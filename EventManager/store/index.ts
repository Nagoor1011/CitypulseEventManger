import { configureStore } from "@reduxjs/toolkit";
import searchReducer from "./EventsSlice";
export const store = configureStore({
    reducer:{
        searchEvent:searchReducer,
    }
})
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch;
