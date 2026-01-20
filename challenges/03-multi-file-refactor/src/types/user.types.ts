export interface User {
    id: string;
    email: string;
    passwordHash: string;
    firstName: string;
    lastName: string;
    avatar?: string;
    bio?: string;
    phoneNumber?: string;
    emailVerified: boolean;
    phoneVerified: boolean;
    twoFactorEnabled: boolean;
    twoFactorSecret?: string;
    preferences: UserPreferences;
    createdAt: Date;
    updatedAt: Date;
    lastLoginAt?: Date;
}

export interface UserPreferences {
    theme: 'light' | 'dark' | 'system';
    language: string;
    timezone: string;
    emailNotifications: boolean;
    pushNotifications: boolean;
    smsNotifications: boolean;
    marketingEmails: boolean;
}

export interface Session {
    id: string;
    userId: string;
    token: string;
    refreshToken: string;
    expiresAt: Date;
    createdAt: Date;
    ipAddress: string;
    userAgent: string;
}

export interface PasswordResetToken {
    token: string;
    userId: string;
    expiresAt: Date;
    used: boolean;
}

export interface EmailVerificationToken {
    token: string;
    userId: string;
    email: string;
    expiresAt: Date;
}

export interface Notification {
    id: string;
    userId: string;
    type: 'email' | 'push' | 'sms';
    title: string;
    body: string;
    read: boolean;
    sentAt: Date;
    readAt?: Date;
}

export interface AuditLog {
    id: string;
    userId: string;
    action: string;
    details: Record<string, unknown>;
    ipAddress: string;
    timestamp: Date;
}
