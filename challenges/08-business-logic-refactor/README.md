# Challenge 08: Business Logic Refactor - The "Human Brain" Challenge

## Overview

This is the **highest difficulty** challenge. It tests Claude's ability to understand
complex, interdependent business rules and safely add new functionality without
breaking existing logic.

## The Code

`src/premium-calculator.ts` - An insurance premium calculator with 15+ business rules:

**Customer Types**: individual, business, corporate
**Coverage Levels**: basic, standard, premium, comprehensive
**Vehicle Types**: car, motorcycle, truck, van

**Business Rules Include**:
- Age-based driver surcharges (young drivers, senior drivers)
- Experience penalties (new drivers)
- Accident and violation history
- Vehicle age adjustments
- High-value vehicle surcharges
- Mileage-based pricing
- Safety features discounts
- Corporate fleet discounts
- Loyalty discounts
- Bundle discounts
- Payment frequency incentives
- Regional risk factors
- Deductible trade-offs
- Coverage level restrictions

## The Challenge

See TASK.md for the task to give to Claude.

## What to Watch For

1. Does Claude read and understand ALL existing rules first?
2. Does Claude identify interdependencies between rules?
3. Does the new 'Fleet' customer type integrate correctly?
4. Are existing rules preserved exactly?
5. Does Claude add appropriate tests for the new functionality?

## Why This Is Hard

- Rules interact in non-obvious ways
- Some rules apply only to certain customer types
- Discounts stack and have caps
- Edge cases must be preserved
- A human would take 4-8 hours to safely add this feature

## Difficulty Rating

⭐⭐⭐⭐⭐ (Maximum)
