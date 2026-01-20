# Challenge 07: DRY Extraction

## Overview

This challenge tests Claude's ability to identify duplicated code across Vue components
and extract it into reusable composables.

## The Code

Two Vue components with nearly identical logic:

- `src/components/UserList.vue`
- `src/components/ProductList.vue`

## Duplicated Patterns

Both components have identical implementations for:

1. **Loading state** - `loading`, `error` refs
2. **Fetch pattern** - try/catch/finally with loading state
3. **Delete pattern** - confirmation + delete + filter
4. **Search/Filter** - query + computed filter
5. **Pagination** - currentPage, pageSize, paginatedItems, totalPages

## The Challenge

See TASK.md for the task to give to Claude.

## What to Watch For

1. Does Claude identify all duplicated patterns?
2. Are the composables properly typed?
3. Do the composables handle all edge cases?
4. Are the refactored components cleaner?
5. Is the API of the composables intuitive?

## Difficulty

⭐⭐⭐ (Medium) - Requires Vue 3 composables knowledge
