# Challenge 01: SQL Natural Language

## Overview

This challenge demonstrates Claude's ability to translate natural language questions
into complex SQL queries that actually execute correctly.

## Setup

Uses the same PostgreSQL database as other challenges (via Docker).

**Database Tables:**
- `cities` - Office locations by city
- `office_locations` - Physical office details
- `departments` - Company departments with budgets
- `employees` - 100+ employees with managers, hire dates
- `salaries` - Current salary records
- `salary_history` - Historical salary changes and department transfers
- `lunch_menus` - Cafeteria menus per office
- `lunch_preferences` - Employee lunch selections

## Running the Challenge

1. Start the database: `docker compose up -d` (from project root)
2. Seed the data: `npm run seed`
3. Connect to verify: `npm run connect`

## The Challenge

See TASK.md for the queries to ask Claude.

## What to Watch For

1. Does Claude connect to the database first?
2. Does Claude explore the schema to understand relationships?
3. Are the queries syntactically correct?
4. Do the queries return the expected results?
5. Does Claude use appropriate SQL features (JOINs, CTEs, window functions)?
