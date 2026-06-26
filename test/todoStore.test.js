import { describe, it, expect } from "vitest";
import { createStore } from "../src/todoStore.js";

describe("todo store basics", () => {
  it("adds a todo with an incrementing id and completed=false", () => {
    const store = createStore();
    const first = store.add("write tests");
    const second = store.add("ship it");

    expect(first).toEqual({ id: 1, title: "write tests", completed: false });
    expect(second.id).toBe(2);
  });

  it("lists todos in insertion order", () => {
    const store = createStore();
    store.add("a");
    store.add("b");

    expect(store.list().map((t) => t.title)).toEqual(["a", "b"]);
  });

  it("gets a todo by id", () => {
    const store = createStore();
    const todo = store.add("find me");

    expect(store.get(todo.id)).toEqual(todo);
  });

  it("returns null when getting a missing id", () => {
    const store = createStore();
    expect(store.get(42)).toBe(null);
  });

  it("keeps stores isolated from each other", () => {
    const a = createStore();
    const b = createStore();
    a.add("only in a");

    expect(a.list()).toHaveLength(1);
    expect(b.list()).toHaveLength(0);
  });
});
