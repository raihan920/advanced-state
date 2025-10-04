import "./App.css";
import { useState } from "react";
import AddTodo from "./components/AddTodo";
import TodoList from "./components/TodoList";
import initialTodos from "./data/initialTodos";
import getNextTodoId from "./utils/getNextTodoId";

function App() {
	const [todos, setTodos] = useState(initialTodos);

	const handleChangeTodo = (todo) => {
		const changedTodos = todos.map((t) => {
			if (t.id === todo.id) {
				return {
					...t,
					title: todo.title,
					done: todo.done,
				};
			}
			return t;
		});
		setTodos(changedTodos);
	};

	const handleDeleteTodo = (id) => {
		const filteredTodos = todos.filter((t) => t.id !== id);
		setTodos(filteredTodos);
	};

	const handleAddTodo = (title) => {
		setTodos([
			...todos,
			{
				id: getNextTodoId(todos),
				title,
				done: false,
			},
		]);
	};

	return (
		<div>
			<h1>Todo Application</h1>
			<AddTodo onAddTodo={handleAddTodo} />
			<TodoList
				todos={todos}
				onChangeTodo={handleChangeTodo}
				onDeleteTodo={handleDeleteTodo}
			/>
		</div>
	);
}

export default App;
