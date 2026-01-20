import { Controller, Post, Get, Patch, Delete, Body, Param, Headers, Req } from '@nestjs/common';
import { UserService } from './user.service';
import { User, UserPreferences } from '../types/user.types';

interface RegisterDto {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
}

interface LoginDto {
    email: string;
    password: string;
}

interface ChangePasswordDto {
    currentPassword: string;
    newPassword: string;
}

interface ResetPasswordDto {
    token: string;
    newPassword: string;
}

@Controller('users')
export class UserController {
    constructor(private readonly userService: UserService) {}

    @Post('register')
    async register(@Body() dto: RegisterDto): Promise<User> {
        return this.userService.register(dto.email, dto.password, dto.firstName, dto.lastName);
    }

    @Post('login')
    async login(@Body() dto: LoginDto, @Req() req: any) {
        return this.userService.login(dto.email, dto.password, req.ip, req.headers['user-agent']);
    }

    @Post('logout')
    async logout(@Headers('x-session-id') sessionId: string): Promise<void> {
        return this.userService.logout(sessionId);
    }

    @Post('refresh')
    async refresh(@Body('refreshToken') refreshToken: string) {
        return this.userService.refreshSession(refreshToken);
    }

    @Post('password/reset-request')
    async requestPasswordReset(@Body('email') email: string): Promise<void> {
        return this.userService.requestPasswordReset(email);
    }

    @Post('password/reset')
    async resetPassword(@Body() dto: ResetPasswordDto): Promise<void> {
        return this.userService.resetPassword(dto.token, dto.newPassword);
    }

    @Post(':id/password/change')
    async changePassword(@Param('id') id: string, @Body() dto: ChangePasswordDto): Promise<void> {
        return this.userService.changePassword(id, dto.currentPassword, dto.newPassword);
    }

    @Post('email/verify')
    async verifyEmail(@Body('token') token: string): Promise<void> {
        return this.userService.verifyEmail(token);
    }

    @Get(':id/profile')
    async getProfile(@Param('id') id: string): Promise<User> {
        return this.userService.getProfile(id);
    }

    @Patch(':id/profile')
    async updateProfile(@Param('id') id: string, @Body() updates: any): Promise<User> {
        return this.userService.updateProfile(id, updates);
    }

    @Patch(':id/preferences')
    async updatePreferences(@Param('id') id: string, @Body() preferences: Partial<UserPreferences>): Promise<UserPreferences> {
        return this.userService.updatePreferences(id, preferences);
    }

    @Delete(':id')
    async deleteAccount(@Param('id') id: string, @Body('password') password: string): Promise<void> {
        return this.userService.deleteAccount(id, password);
    }

    @Post(':id/2fa/enable')
    async enable2FA(@Param('id') id: string): Promise<{ secret: string }> {
        const secret = await this.userService.enable2FA(id);
        return { secret };
    }

    @Post(':id/2fa/confirm')
    async confirm2FA(@Param('id') id: string, @Body('code') code: string): Promise<void> {
        return this.userService.confirm2FA(id, code);
    }

    @Post(':id/2fa/disable')
    async disable2FA(@Param('id') id: string, @Body('password') password: string): Promise<void> {
        return this.userService.disable2FA(id, password);
    }

    @Get(':id/notifications')
    async getNotifications(@Param('id') id: string) {
        return this.userService.getNotifications(id);
    }

    @Patch(':id/notifications/:notificationId/read')
    async markNotificationRead(@Param('id') id: string, @Param('notificationId') notificationId: string): Promise<void> {
        return this.userService.markNotificationRead(id, notificationId);
    }

    @Get(':id/audit-logs')
    async getAuditLogs(@Param('id') id: string) {
        return this.userService.getAuditLogs(id);
    }
}
