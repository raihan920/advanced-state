import { useState, useContext } from "react";
import TodosContext, { useTodos } from "../contexts/TodosContext";

export default function AddTodo() {
	const [title, setTitle] = useState("");
	const { onAddTodo } = useTodos();

	return (
		<>
			<input
				type="text"
				placeholder="Add Task"
				value={title}
				onChange={(e) => setTitle(e.target.value)}
			/>
			<button
				onClick={() => {
					onAddTodo(title);
					setTitle("");
				}}
			>
				Add
			</button>
		</>
	);
}
