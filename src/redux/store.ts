import { configureStore } from '@reduxjs/toolkit'
import counterReducer from './Feature/Counter/counterSlice'
import taskReducer from './Feature/task/taskSlice'
export const store = configureStore({
    reducer: {
        counter: counterReducer,
        tasks: taskReducer
    },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
