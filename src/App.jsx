import "./App.css";
import { useReducer, useState } from "react";
import AddTodo from "./components/AddTodo";
import TodoList from "./components/TodoList";
import initialTodos from "./data/initialTodos";
import getNextTodoId from "./utils/getNextTodoId";
import todosReducer from "./reducers/todosReducer";
import { useImmerReducer } from "use-immer";

function App() {
	const [todos, dispatch] = useImmerReducer(todosReducer, initialTodos);

	const handleChangeTodo = (todo) => {
		dispatch({ type: "change", todo });
	};

	const handleDeleteTodo = (id) => {
		dispatch({ type: "delete", id });
	};

	const handleAddTodo = (title) => {
		dispatch({ type: "add", title });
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
