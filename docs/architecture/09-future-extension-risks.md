# Future Extension Risks

Initial risks to watch:
- permissions becoming scattered across UI and backend
- workflow rules hard-coded in controllers
- activity timeline generated inconsistently
- interview scheduling modeled too loosely
- notes and decisions lacking auditability
- tables and filters becoming tightly coupled to API response shapes

Current implementation-specific risks:
- page mappers may grow too large if filtering and pagination are added without refactoring
- the typed in-repo dataset could tempt future contributors to skip the repository boundary
- shared UI could still become a junk drawer if feature-specific components move there too quickly
- permissions are demonstrated, but a real auth provider will add edge cases around org membership and record scoping
- activity events are still append-only seed data, not true write-side domain events
