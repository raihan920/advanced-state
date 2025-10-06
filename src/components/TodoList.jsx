import { useContext } from "react";
import TodosContext, { useTodos } from "../contexts/TodosContext";
import Todo from "./Todo";

export default function TodoList() {
	const { todos } = useTodos();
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
