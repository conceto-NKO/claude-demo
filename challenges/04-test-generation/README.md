# Challenge 04: Test Generation

## Overview

This challenge tests Claude's ability to generate comprehensive unit tests for
a complex calculation service with many edge cases.

## The Code

`src/discount-engine.ts` - An e-commerce discount calculation engine with:

- Cart item subtotals
- Category-based promotions
- Bulk order discounts
- Customer tier discounts (bronze/silver/gold/platinum)
- First purchase discounts
- Discount codes (percentage, fixed, BOGO, shipping)
- Code stacking rules
- Minimum purchase requirements
- Maximum discount caps
- Category restrictions
- Product exclusions
- Date-based validity
- Usage limits
- Shipping calculations
- Free shipping thresholds

## The Challenge

See TASK.md for the task to give to Claude.

## What to Watch For

1. Does Claude identify all the edge cases?
2. Does Claude test boundary conditions?
3. Does Claude cover error scenarios?
4. Does Claude test code interactions (stacking)?
5. Are the tests well-organized and readable?

## Expected Test Coverage

A thorough test suite should have 30+ test cases covering:

- Empty cart handling
- Single item calculations
- Multiple items with different categories
- All customer tiers
- First purchase bonus
- Bulk discount thresholds (5, 10, 20 items)
- Each discount code type
- Stackable vs non-stackable codes
- Min purchase requirements
- Max discount caps
- Expired codes
- Usage limit exceeded
- Category-restricted codes
- Product exclusions
- Shipping calculations
- Free shipping threshold
- Combined discounts

## Difficulty

⭐⭐⭐ (Medium-High) - Requires understanding all business rules to test them
