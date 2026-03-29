# AI Lessons Learned

> This document tracks the AI's mistakes and how they were resolved to avoid repeating them.

| Date | Mistake Made | Solution/Fix | New Rule |
| :--- | :--- | :--- | :--- |
| 2026-03-29 | Hardcoded `url = "file:./dev.db"` directly in `schema.prisma` causing Prisma CLI validation error in v7. | Reverted back to Prisma v6.19.2 (stable) from v7.x (unstable/next). | Do NOT assume cutting-edge versions of database ORMs (like Prisma v7) unless explicitly requested. Pin to known stable major versions like `^6`. |
| 2026-03-30 | Forgot to use Git version control step after finishing a major UI redesign (Phase 2 completion). | Immediately ran `git add .` and `git commit` as per the user's correction. | ALWAYS commit changes after successfully completing a major milestone/phase. Add version control steps as an explicit task in `task.md`. |

