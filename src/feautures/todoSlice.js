import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  todos: {
    id: 1,
    content:     "Hello World",
  },
};

export const todoSlice = createSlice({
  name: "todoList",
  initialState,
  reducers: {
    addTodo: (state, actions) => {
      const todo = {
        id: Date.now(),
        content: actions.payload.content,
      };

      state.todos.push(todo);
    },
    removeTodo: (state) => {},
    incrementByAmount: (state, action) => {
      state.value += action.payload;
    },
  },
});

export const { addTodo, removeTodo } = todoSlice.actions;

export default todoSlice.reducer;