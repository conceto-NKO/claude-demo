# Challenge 03: Multi-File Refactor

## Overview

This challenge tests Claude's ability to refactor a large monolithic service into
multiple smaller, focused services while maintaining all functionality and tests.

## The Code

`src/user/user.service.ts` - A 400+ line monolithic service handling:

- **Authentication**: login, logout, session management, 2FA
- **Profile Management**: get/update profile, preferences
- **Notifications**: email, push, SMS notifications
- Password reset, email verification, audit logging

## The Problem

The `UserService` violates Single Responsibility Principle. It should be split into:

1. **AuthService** - Authentication, sessions, password management, 2FA
2. **ProfileService** - Profile data, preferences, account deletion
3. **NotificationService** - Email, push, SMS notifications, notification preferences

## Current Structure

```
src/
├── types/
│   └── user.types.ts
└── user/
    ├── user.controller.ts
    ├── user.module.ts
    └── user.service.ts      # Monolith to refactor
```

## Target Structure

```
src/
├── types/
│   └── user.types.ts
├── auth/
│   ├── auth.controller.ts
│   ├── auth.module.ts
│   └── auth.service.ts
├── profile/
│   ├── profile.controller.ts
│   ├── profile.module.ts
│   └── profile.service.ts
└── notification/
    ├── notification.module.ts
    └── notification.service.ts
```

## The Challenge

See TASK.md for the task to give to Claude.

## What to Watch For

1. Does Claude identify which methods belong to which service?
2. Does Claude handle the dependencies between services?
3. Are all imports updated correctly?
4. Does Claude preserve all existing functionality?
5. Does Claude create proper module exports?

## Difficulty

⭐⭐⭐⭐ (High) - Requires understanding of service boundaries and dependency injection
