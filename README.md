# todo-store

A tiny in-memory todo store. This repo exists as a **demo target for the
[Vigil](../Vigil) multi-agent pipeline**: it is small, has zero runtime
dependencies, and ships with a test suite — the ideal shape for a local
(Ollama) model to work on successfully.

## Layout

```
src/todoStore.js          createStore() → { add, list, get }
test/todoStore.test.js     passing tests for the existing methods
test/complete.test.js      FAILING tests for a complete(id) method (the task)
```

## Run the tests

```bash
npm install
npm test
```

The `complete` suite is **red on purpose** — `createStore()` has no
`complete(id)` method yet.

## The task for Vigil

> Add a `complete(id)` method to the store returned by `createStore` in
> `src/todoStore.js`. It must mark the todo with the given id as completed
> (`completed: true`) and return the updated todo, or return `null` if no todo
> has that id. Make every test in `test/complete.test.js` pass without breaking
> the existing tests.

### Running it through Vigil

After pushing this repo to GitHub:

```bash
pnpm pipeline "Add a complete(id) method to createStore in src/todoStore.js that marks a todo as completed and returns it, or returns null if the id is unknown. Make test/complete.test.js pass." \
  --repo https://github.com/<you>/todo-store \
  --branch vigil/complete-todo
```
