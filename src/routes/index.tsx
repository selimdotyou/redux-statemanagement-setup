import MainLayout from "@/layout/MainLayout";
import Counter from "@/pages/counter/Counter";
import Home from "@/pages/Home/Home";
import { createBrowserRouter } from "react-router";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                path: "counter",
                element: <Counter />
            }
        ]
    }
])

