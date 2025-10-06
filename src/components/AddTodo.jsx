import { useState, useContext } from "react";
import TodosContext from "../contexts/TodosContext";

export default function AddTodo() {
	const [title, setTitle] = useState("");
	const { onAddTodo } = useContext(TodosContext);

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
