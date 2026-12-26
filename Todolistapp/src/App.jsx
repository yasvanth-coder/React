import { useState } from 'react'
import Navbar from './components/Navbar'

function App() {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([
    { todo: "todo1", isCompleted: false },
    { todo: "todo2", isCompleted: false },
    { todo: "todo3", isCompleted: false }
  ])

  const handleEdit = (index) => {
    const updatedTodo = window.prompt("Edit todo", todos[index].todo)
    if (updatedTodo === null || updatedTodo.trim() === "") return

    setTodos(todos.map((item, itemIndex) =>
      itemIndex === index ? { ...item, todo: updatedTodo.trim() } : item
    ))
  }

  const handleDelete = (index) => {
    setTodos(todos.filter((_, itemIndex) => itemIndex !== index))
  }

  const handleAdd = () => {
    if (todo.trim() === "") return
    setTodos([...todos, { todo: todo.trim(), isCompleted: false }])
    setTodo("")
  }

  const handleChange = (e) => {
    setTodo(e.target.value)
  }

  const handleCheckbox = (index) => {
    setTodos(todos.map((item, itemIndex) =>
      itemIndex === index
        ? { ...item, isCompleted: !item.isCompleted }
        : item
    ))
  }

  return (
    <>
      <Navbar />
      <div className="container mx-auto p-5 rounded-xl bg-yellow-200 m-3 min-h-screen">
        <div className="addtodo">
          <h1 className="text-2xl font-bold text-center">Your Todo List</h1>
          <h2 className="text-3xl text-center">Add a Todo</h2>
          <input
            onChange={handleChange}
            value={todo}
            type="text"
            className="text bg-yellow-300 text-black p-2 rounded-lg m-3"
            placeholder="Enter a new todo"
          />
          <button
            onClick={handleAdd}
            className="bg-yellow-300 text-black p-2 rounded-lg m-3 hover:bg-amber-400"
          >
            Add
          </button>
          <div className="todos">
            {todos.map((item, index) => (
              <div key={index} className="todo flex">
                <input
                  onChange={() => handleCheckbox(index)}
                  type="checkbox"
                  checked={item.isCompleted}
                  className="m-3"
                />
                <div className={item.isCompleted ? "line-through" : ""}>
                  {item.todo}
                </div>
                <div className="buttons">
                  <button
                    onClick={() => handleEdit(index)}
                    className="bg-yellow-300 text-black p-2 rounded-lg m-3 hover:bg-amber-400"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(index)}
                    className="bg-yellow-300 text-black p-2 rounded-lg m-3 hover:bg-amber-400"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

export default App
