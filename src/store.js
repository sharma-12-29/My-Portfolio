import { configureStore } from "@reduxjs/toolkit";
import pasteReducer from "./redux/slice";


export const store = configureStore({
  reducer: {
    // Add your reducers here
    paste: pasteReducer,
  },
});
