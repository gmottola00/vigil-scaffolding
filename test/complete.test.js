import { describe, it, expect } from "vitest";
import { createStore } from "../src/todoStore.js";

// These tests describe a `complete(id)` method that does not exist yet.
// Implementing it is the task handed to Vigil.
describe("complete", () => {
  it("marks an existing todo as completed and returns the updated todo", () => {
    const store = createStore();
    const todo = store.add("write tests");

    const result = store.complete(todo.id);

    expect(result.completed).toBe(true);
    expect(result.id).toBe(todo.id);
    expect(store.get(todo.id).completed).toBe(true);
  });

  it("returns null for a non-existent id", () => {
    const store = createStore();
    expect(store.complete(999)).toBe(null);
  });

  it("does not affect other todos", () => {
    const store = createStore();
    const a = store.add("a");
    const b = store.add("b");

    store.complete(a.id);

    expect(store.get(b.id).completed).toBe(false);
  });

  it("is idempotent — completing twice keeps it completed", () => {
    const store = createStore();
    const todo = store.add("done");

    store.complete(todo.id);
    const second = store.complete(todo.id);

    expect(second.completed).toBe(true);
  });
});
