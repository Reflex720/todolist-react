import { configureStore } from "@reduxjs/toolkit";
import toolReducer from "../feautures/todoSlice.js"

export const store = configureStore({
  reducer: {
    todo: toolReducer,
  },
});
