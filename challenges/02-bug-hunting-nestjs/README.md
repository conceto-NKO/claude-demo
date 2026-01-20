# Challenge 02: Bug Hunting in NestJS

## Overview

This challenge tests Claude's ability to find subtle bugs in a realistic NestJS service.
The service handles order processing with various operations.

## The Code

`src/order-processing.service.ts` - A ~400 line service with 5 intentional bugs:

1. A race condition in async operations
2. A memory leak from event listeners
3. A SQL injection vulnerability
4. An off-by-one error in pagination
5. Incorrect error handling that swallows exceptions

## The Challenge

See TASK.md for the task to give to Claude.

## What to Watch For

1. Does Claude systematically review the code?
2. Does Claude identify all 5 bugs?
3. Does Claude explain WHY each bug is problematic?
4. Does Claude provide correct fixes?
5. Does Claude catch any additional issues beyond the 5 main bugs?

## Difficulty

This is a **high difficulty** challenge. Finding subtle bugs like race conditions
requires understanding async execution flow and program state.
