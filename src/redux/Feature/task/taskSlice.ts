import type { RootState } from "@/redux/store";
import type { ITask } from "@/type";
import { createSlice } from "@reduxjs/toolkit";

interface InitialState {
    tasks: ITask[];
}

const initialState: InitialState = {
    tasks: [
        {
            id: 'jg3yhhs893',
            title: 'Learn Redux Toolkit',
            description: 'Understand the basics of Redux Toolkit and how to use it in your React applications.',
            isCompleted: false,
            dueDate: '2023-12-31',
            priority: 'high',
        },
        {
            id: 'h3g4h5g6',
            title: 'Build a Task Management App',
            description: 'Create a task management application using React and Redux Toolkit to practice state management.',
            isCompleted: false,
            dueDate: '2024-01-15',
            priority: 'medium',
        },
        {
            id: 'j5g6h7g8',
            title: 'Write Unit Tests',
            description: 'Learn how to write unit tests for your Redux Toolkit slices and React components using Jest and React Testing Library.',
            isCompleted: false,
            dueDate: '2024-01-30',
            priority: 'low',
        }
     
    ]
}

const taskSlice = createSlice({
    name: "task",
    initialState,
    reducers: {

    }
})

export const taskSelector = ((state: RootState) => state.tasks.tasks)

export default taskSlice.reducer;