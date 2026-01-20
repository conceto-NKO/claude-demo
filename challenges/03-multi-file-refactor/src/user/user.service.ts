import { Injectable, UnauthorizedException, BadRequestException, NotFoundException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';
import { User, Session, PasswordResetToken, EmailVerificationToken, Notification, AuditLog, UserPreferences } from '../types/user.types';

@Injectable()
export class UserService {
    private users: Map<string, User> = new Map();
    private sessions: Map<string, Session> = new Map();
    private passwordResetTokens: Map<string, PasswordResetToken> = new Map();
    private emailVerificationTokens: Map<string, EmailVerificationToken> = new Map();
    private notifications: Map<string, Notification[]> = new Map();
    private auditLogs: AuditLog[] = [];

    async register(email: string, password: string, firstName: string, lastName: string): Promise<User> {
        const existingUser = Array.from(this.users.values()).find(u => u.email === email);
        if (existingUser) {
            throw new BadRequestException('Email already registered');
        }

        const passwordHash = await bcrypt.hash(password, 12);
        const user: User = {
            id: crypto.randomUUID(),
            email,
            passwordHash,
            firstName,
            lastName,
            emailVerified: false,
            phoneVerified: false,
            twoFactorEnabled: false,
            preferences: this.getDefaultPreferences(),
            createdAt: new Date(),
            updatedAt: new Date(),
        };

        this.users.set(user.id, user);
        await this.sendVerificationEmail(user);
        await this.sendWelcomeNotification(user);
        this.logAudit(user.id, 'USER_REGISTERED', { email }, '127.0.0.1');

        return this.sanitizeUser(user);
    }

    async login(email: string, password: string, ipAddress: string, userAgent: string): Promise<{ user: User; session: Session }> {
        const user = Array.from(this.users.values()).find(u => u.email === email);
        if (!user) {
            throw new UnauthorizedException('Invalid credentials');
        }

        const passwordValid = await bcrypt.compare(password, user.passwordHash);
        if (!passwordValid) {
            this.logAudit(user.id, 'LOGIN_FAILED', { reason: 'invalid_password' }, ipAddress);
            throw new UnauthorizedException('Invalid credentials');
        }

        if (user.twoFactorEnabled) {
            throw new BadRequestException('2FA required');
        }

        const session = await this.createSession(user.id, ipAddress, userAgent);
        user.lastLoginAt = new Date();
        this.users.set(user.id, user);
        this.logAudit(user.id, 'LOGIN_SUCCESS', {}, ipAddress);

        return { user: this.sanitizeUser(user), session };
    }

    async logout(sessionId: string): Promise<void> {
        const session = this.sessions.get(sessionId);
        if (session) {
            this.logAudit(session.userId, 'LOGOUT', {}, session.ipAddress);
            this.sessions.delete(sessionId);
        }
    }

    async validateSession(token: string): Promise<User | null> {
        const session = Array.from(this.sessions.values()).find(s => s.token === token);
        if (!session || session.expiresAt < new Date()) {
            return null;
        }
        const user = this.users.get(session.userId);
        return user ? this.sanitizeUser(user) : null;
    }

    async refreshSession(refreshToken: string): Promise<Session> {
        const session = Array.from(this.sessions.values()).find(s => s.refreshToken === refreshToken);
        if (!session) {
            throw new UnauthorizedException('Invalid refresh token');
        }

        this.sessions.delete(session.id);
        return this.createSession(session.userId, session.ipAddress, session.userAgent);
    }

    async requestPasswordReset(email: string): Promise<void> {
        const user = Array.from(this.users.values()).find(u => u.email === email);
        if (!user) return;

        const token: PasswordResetToken = {
            token: crypto.randomBytes(32).toString('hex'),
            userId: user.id,
            expiresAt: new Date(Date.now() + 3600000),
            used: false,
        };

        this.passwordResetTokens.set(token.token, token);
        await this.sendPasswordResetEmail(user.email, token.token);
        this.logAudit(user.id, 'PASSWORD_RESET_REQUESTED', {}, '127.0.0.1');
    }

    async resetPassword(token: string, newPassword: string): Promise<void> {
        const resetToken = this.passwordResetTokens.get(token);
        if (!resetToken || resetToken.used || resetToken.expiresAt < new Date()) {
            throw new BadRequestException('Invalid or expired token');
        }

        const user = this.users.get(resetToken.userId);
        if (!user) {
            throw new NotFoundException('User not found');
        }

        user.passwordHash = await bcrypt.hash(newPassword, 12);
        user.updatedAt = new Date();
        this.users.set(user.id, user);

        resetToken.used = true;
        this.passwordResetTokens.set(token, resetToken);

        await this.invalidateAllSessions(user.id);
        await this.sendPasswordChangedNotification(user);
        this.logAudit(user.id, 'PASSWORD_RESET_COMPLETED', {}, '127.0.0.1');
    }

    async changePassword(userId: string, currentPassword: string, newPassword: string): Promise<void> {
        const user = this.users.get(userId);
        if (!user) {
            throw new NotFoundException('User not found');
        }

        const passwordValid = await bcrypt.compare(currentPassword, user.passwordHash);
        if (!passwordValid) {
            throw new UnauthorizedException('Current password is incorrect');
        }

        user.passwordHash = await bcrypt.hash(newPassword, 12);
        user.updatedAt = new Date();
        this.users.set(user.id, user);

        await this.sendPasswordChangedNotification(user);
        this.logAudit(user.id, 'PASSWORD_CHANGED', {}, '127.0.0.1');
    }

    async sendVerificationEmail(user: User): Promise<void> {
        const token: EmailVerificationToken = {
            token: crypto.randomBytes(32).toString('hex'),
            userId: user.id,
            email: user.email,
            expiresAt: new Date(Date.now() + 86400000),
        };

        this.emailVerificationTokens.set(token.token, token);
        console.log(`[EMAIL] Verification email sent to ${user.email} with token ${token.token}`);
    }

    async verifyEmail(token: string): Promise<void> {
        const verificationToken = this.emailVerificationTokens.get(token);
        if (!verificationToken || verificationToken.expiresAt < new Date()) {
            throw new BadRequestException('Invalid or expired token');
        }

        const user = this.users.get(verificationToken.userId);
        if (!user) {
            throw new NotFoundException('User not found');
        }

        user.emailVerified = true;
        user.updatedAt = new Date();
        this.users.set(user.id, user);

        this.emailVerificationTokens.delete(token);
        this.logAudit(user.id, 'EMAIL_VERIFIED', {}, '127.0.0.1');
    }

    async getProfile(userId: string): Promise<User> {
        const user = this.users.get(userId);
        if (!user) {
            throw new NotFoundException('User not found');
        }
        return this.sanitizeUser(user);
    }

    async updateProfile(userId: string, updates: Partial<Pick<User, 'firstName' | 'lastName' | 'avatar' | 'bio' | 'phoneNumber'>>): Promise<User> {
        const user = this.users.get(userId);
        if (!user) {
            throw new NotFoundException('User not found');
        }

        Object.assign(user, updates, { updatedAt: new Date() });
        this.users.set(user.id, user);
        this.logAudit(user.id, 'PROFILE_UPDATED', { fields: Object.keys(updates) }, '127.0.0.1');

        return this.sanitizeUser(user);
    }

    async updatePreferences(userId: string, preferences: Partial<UserPreferences>): Promise<UserPreferences> {
        const user = this.users.get(userId);
        if (!user) {
            throw new NotFoundException('User not found');
        }

        user.preferences = { ...user.preferences, ...preferences };
        user.updatedAt = new Date();
        this.users.set(user.id, user);
        this.logAudit(user.id, 'PREFERENCES_UPDATED', { fields: Object.keys(preferences) }, '127.0.0.1');

        return user.preferences;
    }

    async deleteAccount(userId: string, password: string): Promise<void> {
        const user = this.users.get(userId);
        if (!user) {
            throw new NotFoundException('User not found');
        }

        const passwordValid = await bcrypt.compare(password, user.passwordHash);
        if (!passwordValid) {
            throw new UnauthorizedException('Password is incorrect');
        }

        await this.invalidateAllSessions(userId);
        this.users.delete(userId);
        this.notifications.delete(userId);
        this.logAudit(userId, 'ACCOUNT_DELETED', {}, '127.0.0.1');
    }

    async enable2FA(userId: string): Promise<string> {
        const user = this.users.get(userId);
        if (!user) {
            throw new NotFoundException('User not found');
        }

        const secret = crypto.randomBytes(20).toString('hex');
        user.twoFactorSecret = secret;
        user.updatedAt = new Date();
        this.users.set(user.id, user);

        return secret;
    }

    async confirm2FA(userId: string, code: string): Promise<void> {
        const user = this.users.get(userId);
        if (!user || !user.twoFactorSecret) {
            throw new BadRequestException('2FA not initialized');
        }

        if (code !== '123456') {
            throw new BadRequestException('Invalid code');
        }

        user.twoFactorEnabled = true;
        user.updatedAt = new Date();
        this.users.set(user.id, user);

        await this.send2FAEnabledNotification(user);
        this.logAudit(user.id, '2FA_ENABLED', {}, '127.0.0.1');
    }

    async disable2FA(userId: string, password: string): Promise<void> {
        const user = this.users.get(userId);
        if (!user) {
            throw new NotFoundException('User not found');
        }

        const passwordValid = await bcrypt.compare(password, user.passwordHash);
        if (!passwordValid) {
            throw new UnauthorizedException('Password is incorrect');
        }

        user.twoFactorEnabled = false;
        user.twoFactorSecret = undefined;
        user.updatedAt = new Date();
        this.users.set(user.id, user);

        this.logAudit(user.id, '2FA_DISABLED', {}, '127.0.0.1');
    }

    async getNotifications(userId: string): Promise<Notification[]> {
        return this.notifications.get(userId) || [];
    }

    async markNotificationRead(userId: string, notificationId: string): Promise<void> {
        const userNotifications = this.notifications.get(userId) || [];
        const notification = userNotifications.find(n => n.id === notificationId);
        if (notification) {
            notification.read = true;
            notification.readAt = new Date();
        }
    }

    async sendNotification(userId: string, type: 'email' | 'push' | 'sms', title: string, body: string): Promise<void> {
        const user = this.users.get(userId);
        if (!user) return;

        if (type === 'email' && !user.preferences.emailNotifications) return;
        if (type === 'push' && !user.preferences.pushNotifications) return;
        if (type === 'sms' && !user.preferences.smsNotifications) return;

        const notification: Notification = {
            id: crypto.randomUUID(),
            userId,
            type,
            title,
            body,
            read: false,
            sentAt: new Date(),
        };

        const userNotifications = this.notifications.get(userId) || [];
        userNotifications.push(notification);
        this.notifications.set(userId, userNotifications);

        console.log(`[${type.toUpperCase()}] To ${userId}: ${title}`);
    }

    async getAuditLogs(userId: string): Promise<AuditLog[]> {
        return this.auditLogs.filter(log => log.userId === userId);
    }

    private async createSession(userId: string, ipAddress: string, userAgent: string): Promise<Session> {
        const session: Session = {
            id: crypto.randomUUID(),
            userId,
            token: crypto.randomBytes(32).toString('hex'),
            refreshToken: crypto.randomBytes(32).toString('hex'),
            expiresAt: new Date(Date.now() + 86400000),
            createdAt: new Date(),
            ipAddress,
            userAgent,
        };

        this.sessions.set(session.id, session);
        return session;
    }

    private async invalidateAllSessions(userId: string): Promise<void> {
        for (const [sessionId, session] of this.sessions) {
            if (session.userId === userId) {
                this.sessions.delete(sessionId);
            }
        }
    }

    private getDefaultPreferences(): UserPreferences {
        return {
            theme: 'system',
            language: 'en',
            timezone: 'UTC',
            emailNotifications: true,
            pushNotifications: true,
            smsNotifications: false,
            marketingEmails: false,
        };
    }

    private sanitizeUser(user: User): User {
        const { passwordHash, twoFactorSecret, ...sanitized } = user;
        return sanitized as User;
    }

    private logAudit(userId: string, action: string, details: Record<string, unknown>, ipAddress: string): void {
        this.auditLogs.push({
            id: crypto.randomUUID(),
            userId,
            action,
            details,
            ipAddress,
            timestamp: new Date(),
        });
    }

    private async sendWelcomeNotification(user: User): Promise<void> {
        await this.sendNotification(user.id, 'email', 'Welcome!', `Welcome to our platform, ${user.firstName}!`);
    }

    private async sendPasswordResetEmail(email: string, token: string): Promise<void> {
        console.log(`[EMAIL] Password reset sent to ${email} with token ${token}`);
    }

    private async sendPasswordChangedNotification(user: User): Promise<void> {
        await this.sendNotification(user.id, 'email', 'Password Changed', 'Your password was recently changed.');
    }

    private async send2FAEnabledNotification(user: User): Promise<void> {
        await this.sendNotification(user.id, 'email', '2FA Enabled', 'Two-factor authentication has been enabled on your account.');
    }
}
