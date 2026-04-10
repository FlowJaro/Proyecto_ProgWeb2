import { useEffect, useState } from "react";
import type { Task } from "../types/task";

export const useTasks = () => {
    const [tasks, setTasks] = useState<Task[]>([]);

    useEffect(() => {
        const data = localStorage.getItem("tasks");
        if (data) setTasks(JSON.parse(data));
    }, []);

    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }, [tasks]);

    const addTask = (title: string) => {
        const newTask: Task = {
        id: crypto.randomUUID(),
        title,
        completed: false,
        createdAt: Date.now(),
        };
        setTasks([...tasks, newTask]);
    };

    const toggleTask = (id: string) => {
        setTasks(tasks.map(t =>
        t.id === id ? { ...t, completed: !t.completed } : t
        ));
    };

    const deleteTask = (id: string) => {
        setTasks(tasks.filter(t => t.id !== id));
    };

    return { tasks, addTask, toggleTask, deleteTask };
    };