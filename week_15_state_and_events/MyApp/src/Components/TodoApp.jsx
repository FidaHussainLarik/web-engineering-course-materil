import { useState } from 'react'

function TodoApp() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Review useState & React rendering cycle', completed: true },
    { id: 2, text: 'Build interactive catalogue with filters & cart', completed: false },
    { id: 3, text: 'Implement multi-step form with parent state validation', completed: false },
  ])
  const [inputText, setInputText] = useState('')
  const [filter, setFilter] = useState('all')

  function handleAddTodo(event) {
    event.preventDefault()
    if (!inputText.trim()) return
    setTodos((previousTodos) => [
      ...previousTodos,
      { id: Date.now(), text: inputText.trim(), completed: false },
    ])
    setInputText('')
  }

  function handleToggleTodo(id) {
    setTodos((previousTodos) => previousTodos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo,
    ))
  }

  function handleDeleteTodo(id) {
    setTodos((previousTodos) => previousTodos.filter((todo) => todo.id !== id))
  }

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed
    if (filter === 'done') return todo.completed
    return true
  })
  const remainingCount = todos.filter((todo) => !todo.completed).length

  return (
    <div className="todo-app demo-content">
      <form className="todo-entry" onSubmit={handleAddTodo}>
        <input
          aria-label="New task"
          value={inputText}
          onChange={(event) => setInputText(event.target.value)}
          placeholder="What needs to be done?"
        />
        <button className="button button-primary" type="submit">Add task <span aria-hidden="true">+</span></button>
      </form>
      <div className="todo-toolbar">
        <span className="remaining-count"><strong>{remainingCount}</strong> items left</span>
        <div className="filter-group" aria-label="Filter tasks">
          {['all', 'active', 'done'].map((status) => (
            <button
              className={`filter-button${filter === status ? ' is-selected' : ''}`}
              type="button"
              aria-pressed={filter === status}
              key={status}
              onClick={() => setFilter(status)}
            >
              {status === 'done' ? 'Done' : status[0].toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>
      </div>
      {filteredTodos.length > 0 ? (
        <ul className="todo-list">
          {filteredTodos.map((todo) => (
            <li className={`todo-item${todo.completed ? ' is-completed' : ''}`} key={todo.id}>
              <label className="todo-label">
                <input type="checkbox" checked={todo.completed} onChange={() => handleToggleTodo(todo.id)} />
                <span className="custom-checkbox" aria-hidden="true">{todo.completed ? '✓' : ''}</span>
                <span>{todo.text}</span>
              </label>
              <button className="delete-button" type="button" aria-label={`Delete ${todo.text}`} onClick={() => handleDeleteTodo(todo.id)}>×</button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="empty-state">No tasks in this view yet.</p>
      )}
    </div>
  )
}

export default TodoApp
