/**
 * A tiny in-memory todo store.
 *
 * `createStore()` returns an isolated store instance, so each call starts
 * empty. Ids are assigned incrementally starting from 1.
 */
export function createStore() {
  const todos = [];
  let nextId = 1;

  return {
    /**
     * Add a new todo.
     * @param {string} title
     * @returns {{ id: number, title: string, completed: boolean }}
     */
    add(title) {
      const todo = { id: nextId++, title, completed: false };
      todos.push(todo);
      return todo;
    },

    /**
     * List all todos (newest insertion order).
     * @returns {Array<{ id: number, title: string, completed: boolean }>}
     */
    list() {
      return [...todos];
    },

    /**
     * Get a single todo by id, or `null` if it does not exist.
     * @param {number} id
     */
    get(id) {
      return todos.find((t) => t.id === id) ?? null;
    },

    // TODO (Vigil task): add a `complete(id)` method.
    // See test/complete.test.js for the expected behaviour.
  };
}
