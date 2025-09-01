# Bank Simulation

A simple, in-memory banking system built with **TypeScript** as part of a coding test.  
Everything runs entirely in memory—no CLI, UI, or database—so all interactions are tested via unit tests.

---

## Overview

This mini banking system simulates the core operations you’d expect from a basic bank:

- Create new users with an initial deposit greater than 0
- Make deposits and withdrawals
- Check account balances
- View transaction history (sortable)
- Transfer money between users (with validation)
- Allow a “bank manager” view to see total funds and all transactions

The design is intentionally simple, modular, and easy to understand, while still being extensible for future features.

---

## Assumptions & Constraints

- Everything is in-memory; no persistence to disk
- No authentication—roles are implied in tests (manager vs. user)
- Transactions are immutable once created
- Sorting is simple (by date, amount, etc.)
- Only positive amounts are allowed

---

## Production Considerations

If this were a real-world application, we would need:

- Database storage (SQL or NoSQL) with proper schema
- Authentication and authorization for users and managers
- Concurrency control and atomic operations for transfers
- Input validation and robust error handling
- Audit logging and monitoring

---

## Setup & Test

Install dependencies:

```bash
npm install
npm test
