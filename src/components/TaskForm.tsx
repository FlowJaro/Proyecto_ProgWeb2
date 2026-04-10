import { useState } from "react";

interface Props {
    onAdd: (title: string) => void;
}

export const TaskForm = ({ onAdd }: Props) => {
    const [input, setInput] = useState("");
        const handleSubmit = () => {
            if (!input.trim()) return;
            onAdd(input);
            setInput("");
        };

return (
    <div>
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Nueva tarea..."/>
        <button onClick={handleSubmit}>Agregar</button>
    </div>
    );
};