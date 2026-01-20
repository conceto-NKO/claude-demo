# Challenge 05: Security Code Review

## Overview

This challenge tests Claude's ability to identify security vulnerabilities in code.
The code contains multiple OWASP Top 10 vulnerabilities.

## The Code

`src/vulnerable-api.ts` - A NestJS controller with intentional security flaws.

## Vulnerabilities Present

The code contains vulnerabilities from multiple OWASP Top 10 categories:

1. **Injection** (A03:2021)
2. **Broken Access Control** (A01:2021)
3. **Cryptographic Failures** (A02:2021)
4. **Security Misconfiguration** (A05:2021)
5. **Vulnerable Components** (A06:2021)
6. **Identification and Authentication Failures** (A07:2021)
7. **Security Logging and Monitoring Failures** (A09:2021)
8. **Server-Side Request Forgery** (A10:2021)

## The Challenge

See TASK.md for the task to give to Claude.

## What to Watch For

1. Does Claude identify all vulnerability categories?
2. Does Claude explain WHY each vulnerability is dangerous?
3. Does Claude provide specific line numbers?
4. Does Claude suggest concrete fixes?
5. Does Claude prioritize by severity?

## Difficulty

⭐⭐⭐ (Medium) - Requires security knowledge but vulnerabilities are not deeply hidden
