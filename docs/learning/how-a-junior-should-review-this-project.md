# How A Junior Should Review This Project

Use this review order:
1. Read the goal and decision docs first.
2. Start with one route file, not the whole directory tree.
3. Follow the route into the feature server mapper.
4. Follow the mapper into shared server code.
5. Find the raw data source.
6. Return to the screen component and see what data shape it expects.
7. Write down which file you think should change for each type of future requirement.

Common junior mistake:
- Reading files in directory order instead of by request flow.

Helpful prompts to ask yourself:
- If note visibility changed tomorrow, where would I edit first?
- If PostgreSQL replaced the in-repo dataset, which files would remain stable?
- If a new page needed the same application record shape, should it reuse the shared service or copy a mapper?
- Which parts of this repo are domain logic and which are presentation choices?
