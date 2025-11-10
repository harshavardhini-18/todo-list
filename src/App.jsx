import { useState } from 'react'
import './App.css'

function App() {
  const [todos, setTodos] = useState([])
  const [input, setInput] = useState('')
  const [filter, setFilter] = useState('All')

  const addTodo = () => {
    if (input.trim()) {
      setTodos([...todos, { id: Date.now(), text: input, completed: false }])
      setInput('')
    }
  }

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed))
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTodo()
    }
  }

  const filteredTodos = todos.filter(todo => {
    if (filter === 'Active') return !todo.completed
    if (filter === 'Completed') return todo.completed
    return true
  })

  return (
    <div className="app-container">
      <div className="todo-wrapper">
        <div className="header">
          <h1>Todo List</h1>
        </div>

        <div className="input-section">
          <input
            type="text"
            placeholder="Add your list here..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            className="todo-input"
          />
        </div>

        <div className="todo-list">
          {filteredTodos.length === 0 ? (
            <div className="empty-state">
              <p>No {filter.toLowerCase()} todos</p>
            </div>
          ) : (
            filteredTodos.map(todo => (
              <div key={todo.id} className="todo-item">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  className="todo-checkbox"
                />
                <span className={`todo-text ${todo.completed ? 'completed' : ''}`}>
                  {todo.text}
                </span>
                <button
                  onClick={() => {}}
                  className="delete-btn"
                >
                  ✕
                </button>
              </div>
            ))
          )}
        </div>

        <div className="footer">
          <div className="todo-count">
            <span>0 items left</span>
          </div>
          <div className="filters">
            <button
              className={`filter-btn ${filter === 'All' ? 'active' : ''}`}
              onClick={() => setFilter('All')}
            >
              All
            </button>
            <button
              className={`filter-btn ${filter === 'Active' ? 'active' : ''}`}
              onClick={() => setFilter('Active')}
            >
              Active
            </button>
            <button
              className={`filter-btn ${filter === 'Completed' ? 'active' : ''}`}
              onClick={() => setFilter('Completed')}
            >
              Completed
            </button>
          </div>
          <button onClick={clearCompleted} className="clear-btn">
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
