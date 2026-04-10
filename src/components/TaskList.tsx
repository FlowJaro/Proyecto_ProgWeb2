import type { Task } from "../types/task";
import { TaskItem } from "./TaskItem";

interface Props {
    tasks: Task[];
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
}

export const TaskList = ({ tasks, onToggle, onDelete }: Props) => {
    return (
        <ul>
            {tasks.map(task => (
                <TaskItem key={task.id} task={task} onToggle={onToggle} onDelete={onDelete}/>
                ))}
        </ul>
    );
};