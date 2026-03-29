# AI Lessons Learned

> This document tracks the AI's mistakes and how they were resolved to avoid repeating them.

| Date | Mistake Made | Solution/Fix | New Rule |
| :--- | :--- | :--- | :--- |
| 2026-03-29 | Hardcoded `url = "file:./dev.db"` directly in `schema.prisma` causing Prisma CLI validation error in v7. | Reverted back to Prisma v6.19.2 (stable) from v7.x (unstable/next). | Do NOT assume cutting-edge versions of database ORMs (like Prisma v7) unless explicitly requested. Pin to known stable major versions like `^6`. |

