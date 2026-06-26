export function createStore() {
  const todos = [];
  let nextId = 1;

  return {
    add(title) {
      const todo = { id: nextId++, title, completed: false };
      todos.push(todo);
      return todo;
    },

    list() {
      return [...todos];
    },

    get(id) {
      return todos.find((t) => t.id === id) ?? null;
    },

    complete(id) {
      const todo = todos.find((t) => t.id === id);
      if (todo) {
        todo.completed = true;
        return todo;
      }
      return null;
    },
  };
}