import { useContext } from "react";
import TodosContext from "../contexts/TodosContext";
import Todo from "./Todo";

export default function TodoList() {
	const { todos } = useContext(TodosContext);
	return (
		<ul>
			{todos.map((todo) => (
				<li key={todo.id}>
					<Todo todo={todo} />
				</li>
			))}
		</ul>
	);
}
