export interface ITask {
    id: string;
    title: string;
    description: string;
    isCompleted: boolean;
    dueDate: string;
    priority: 'low' | 'medium' | 'high';
}