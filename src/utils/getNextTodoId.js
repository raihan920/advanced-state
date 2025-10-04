export default function getNextTodoId(todos) {
	if (todos.length === 0) return 1;

	const maxId = todos.reduce((maxID, todo) => Math.max(maxID, todo.id), 0);

	return maxId + 1;
}
