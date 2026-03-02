# User API Design — My Submission

Solution for the EliteBuilders User API Design Challenge.

## Approach

Built a synchronous, in-memory CRUD API with:
- **Email normalization** — trim + lowercase for case-insensitive uniqueness
- **Defensive copying** — returned user objects are clones, preventing external mutation of the store
- **Input validation** — duplicate email detection on create and update, non-existent user checks
- **Unique IDs** — counter + timestamp combination ensures uniqueness

## Running Tests

```bash
npm install
npm test
```

## Key Design Decisions

1. **Map-based store** — O(1) lookups by ID, simple iteration for email checks
2. **Clone on return** — prevents callers from mutating internal state
3. **Email normalization** — handles `Alice@Example.com` and `alice@example.com` as the same email
4. **Timestamp IDs** — includes both a counter and timestamp for guaranteed uniqueness
