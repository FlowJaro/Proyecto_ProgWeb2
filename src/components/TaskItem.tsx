import type { Task } from "../types/task";

interface Props {
    task: Task;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
}

export const TaskItem = ({ task, onToggle, onDelete }: Props) => {
    return (
    <li>
        <span onClick={() => onToggle(task.id)} style={{textDecoration: task.completed ? "line-through" : "none", opacity: task.completed ? 0.6 : 1, cursor: "pointer"}}>
            {task.title}
        </span>
        <button onClick={() => onDelete(task.id)}>❌</button>
    </li>
    );
};