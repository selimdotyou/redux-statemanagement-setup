import TaskCard from "@/components/module/Task/taskCard";
import { taskSelector } from "@/redux/Feature/task/taskSlice";
import { useAppSelector } from "@/redux/hooks";

const Todo = () => {
    const tasks = useAppSelector(taskSelector);
    console.log(tasks);
    return (
        <div>
           <h1 className="text-2xl font-bold text-center">Task List</h1>
           <div className="mt-4">
               {tasks.map((task) => (
                   <div key={task.id} className="mb-4">
                       {
                        tasks.map((task) => (
                            <TaskCard key={task.id} task={task} />
                        ))
                       }
                   </div>
               ))}
           </div>
        </div>
    );
};

export default Todo;