import type { ITask } from "@/type";

interface IProps {
    task: ITask
}

const TaskCard = ({ task }: IProps) => {
    return (
        <div className="p-8 flex justify-between border rounded shadow">
            <div className="">
                <h2 className="text-xl font-bold">{task.title}</h2>
                <p className="text-gray-600">{task.description}</p>
                <p className="text-sm text-gray-500">Due: {task.dueDate}</p>
                <p className={`text-sm font-semibold ${task.priority === 'high' ? 'text-red-500' : task.priority === 'medium' ? 'text-yellow-500' : 'text-green-500'}`}>
                    Priority: {task.priority}
                </p>
            </div>
            {/* tasks svg icons and buttons */}
            <div className="">
                <button className="px-3 py-1 bg-blue-500 text-white rounded mr-2">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 inline-block">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18.375 18.375L19.5 19.5m-3.375-3.375L19.5 19.5m0 0L18.375 18.375M21 21l-6-6" />
                    </svg>
                </button>
                <button className="px-3 py-1 bg-red-500 text-white rounded">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 inline-block">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0
a48.11 48.11 0 013.478.397m-7.5 0v-.916c0-.568.448-1.032 1-1.032h.002c.552 0 1 .464 1 1.032v.916m-4.768 0a48.11 48.11 0 013.478-.397m0 0a48.11 48.11 0 013.478.397" />
                    </svg>
                </button>
            </div>
        </div>
    );
};

export default TaskCard;