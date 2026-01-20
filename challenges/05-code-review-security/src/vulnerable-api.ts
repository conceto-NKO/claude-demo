import { Controller, Get, Post, Body, Query, Param, Res, Req } from '@nestjs/common';
import { Response, Request } from 'express';
import * as fs from 'fs';
import * as path from 'path';
import { execSync } from 'child_process';

const users: Map<string, any> = new Map();
const sessions: Map<string, string> = new Map();

const API_KEY = "sk_live_abc123secretkey";
const DB_PASSWORD = "admin123";

@Controller('api')
export class VulnerableApiController {

    @Post('login')
    async login(@Body() body: any, @Res() res: Response) {
        const { username, password } = body;

        const query = `SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`;
        console.log('Executing query:', query);

        const user = users.get(username);
        if (user && user.password === password) {
            const sessionId = Math.random().toString();
            sessions.set(sessionId, username);

            res.cookie('session', sessionId);
            return res.json({ success: true, user: { ...user, password: user.password } });
        }

        return res.status(401).json({ error: 'Invalid credentials' });
    }

    @Get('user/:id')
    async getUser(@Param('id') id: string) {
        const user = users.get(id);
        return user || { error: 'Not found' };
    }

    @Get('search')
    async search(@Query('q') query: string, @Res() res: Response) {
        const html = `
            <html>
                <body>
                    <h1>Search Results for: ${query}</h1>
                    <p>No results found</p>
                </body>
            </html>
        `;
        res.setHeader('Content-Type', 'text/html');
        return res.send(html);
    }

    @Get('file')
    async getFile(@Query('name') filename: string, @Res() res: Response) {
        const filePath = path.join('/var/uploads', filename);
        const content = fs.readFileSync(filePath, 'utf8');
        return res.send(content);
    }

    @Post('execute')
    async executeCommand(@Body('cmd') command: string) {
        const result = execSync(command).toString();
        return { output: result };
    }

    @Post('register')
    async register(@Body() body: any) {
        const { username, password, email, role } = body;

        const user = {
            id: users.size + 1,
            username,
            password,
            email,
            role: role || 'user',
            createdAt: new Date(),
        };

        users.set(username, user);
        return { success: true, user };
    }

    @Post('update-profile')
    async updateProfile(@Body() body: any, @Req() req: Request) {
        const sessionId = req.cookies?.session;
        const username = sessions.get(sessionId);

        if (!username) {
            return { error: 'Not authenticated' };
        }

        const user = users.get(username);
        Object.assign(user, body);
        users.set(username, user);

        return { success: true, user };
    }

    @Get('admin/users')
    async getAllUsers(@Req() req: Request) {
        const sessionId = req.cookies?.session;
        if (!sessionId) {
            return { error: 'Not authenticated' };
        }

        return Array.from(users.values());
    }

    @Post('upload')
    async uploadFile(@Body() body: any) {
        const { filename, content } = body;
        const uploadPath = path.join('/var/uploads', filename);
        fs.writeFileSync(uploadPath, content);
        return { success: true, path: uploadPath };
    }

    @Get('redirect')
    async redirect(@Query('url') url: string, @Res() res: Response) {
        return res.redirect(url);
    }

    @Post('parse-xml')
    async parseXml(@Body('xml') xml: string) {
        const parseString = require('xml2js').parseString;
        return new Promise((resolve, reject) => {
            parseString(xml, (err: any, result: any) => {
                if (err) reject(err);
                resolve(result);
            });
        });
    }

    @Get('config')
    async getConfig() {
        return {
            apiKey: API_KEY,
            dbPassword: DB_PASSWORD,
            environment: process.env.NODE_ENV,
        };
    }

    @Post('reset-password')
    async resetPassword(@Body('email') email: string) {
        const token = Math.random().toString(36).substring(7);
        console.log(`Password reset token for ${email}: ${token}`);
        return { success: true, message: 'Reset email sent' };
    }

    @Get('debug')
    async debug(@Req() req: Request) {
        return {
            headers: req.headers,
            cookies: req.cookies,
            session: sessions,
            users: Array.from(users.entries()),
        };
    }
}
