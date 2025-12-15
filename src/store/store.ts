import { configureStore } from "@reduxjs/toolkit";
import filterReducer from "./filterSlice";

export const store = configureStore({
  reducer: {
    filter: filterReducer,
  },
});

// Типы для TypeScript, чтобы useSelector/useDispatch были типизированы
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
