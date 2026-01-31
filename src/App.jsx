import { useState, useEffect } from 'react'
import './App.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus } from '@fortawesome/free-solid-svg-icons'; 
import Navbar from './components/Navbar'

function App() {
  const [todos, setTodos] = useState([]);
  const [todo, setTodo] = useState("");

  const saveTodos = () => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }

  useEffect(() => {
    let todoString = localStorage.getItem("todos")
    if (todoString){
      let todos = JSON.parse(todoString)
      setTodos(todos)
    }
  }, [])
  
  

  const handleChange = (e) => {
    setTodo(e.target.value)
    saveTodos()
  }

  const handleAdd = ()=>{
    setTodos([...todos, {todo, isDone:false}]);
    setTodo("");
    saveTodos()
    console.log(todos);
  }  

  const handleCheckbox = (e) => {
    let todo_name = e.target.name;
    let index = todos.findIndex(item=>{
      return item.todo === todo_name
    });

    let newTodos = [...todos]
    newTodos[index].isDone = !newTodos[index].isDone
    setTodos(newTodos)
    saveTodos()
    console.log(newTodos[index])
  }
  

  const handleEdit = (e) => {
    let todo_name = e.target.name;
    console.log(todo_name)
    setTodo(todo_name)
    
    let newTodos = todos.filter(item=>{
      return item.todo != todo_name
    })
    setTodos(newTodos)
    saveTodos()
  }
  const handleRemove = (e) => {
    let todo_name = e.target.name;
    
    let newTodos = todos.filter(item=>{
      return item.todo != todo_name
    })
    setTodos(newTodos)
    saveTodos()
  }

  return (
    <>
      <Navbar/>
      <div className="bg-gray-700 w-[100vw] h-[100vh] text-white mx-auto flex items-center justify-center">

        <div className='flex flex-col items-start text-center text-2xl'>

          <div className="title flex flex-col items-start">
            <h1 className="bg-slate-950 w-fit px-8 py-6 m-2 ml-6 rounded-3xl">Your Tasks:</h1>
            <span className="input">
              <input onChange={handleChange} type="text" name="" id="" value={todo} className='my-4 ml-8 rounded-lg bg-slate-500/50 border-2 border-slate-300/50' />
              <button onClick={handleAdd} type='submit' className='bg-gray-900/90 text-lg rounded-2xl my-2 ml-8 px-6 py-1'><FontAwesomeIcon icon={faPlus} className='pr-2'/>ADD TASK</button>
            </span>
          </div>

          <div id="container" className='bg-slate-900/60 w-[60vw] mb-6 mx-6 py-8 p-6 m-2 rounded-3xl'>

            <div className="todos">

              {todos.length === 0 && <div>No todos here, add something</div>}

              {todos.map((item)=>{
                return <div key={item.todo} className="todo flex justify-between my-2">
                <div className="task px-4">
                  <input type="checkbox" onChange={handleCheckbox} checked={item.isDone} name={item.todo} id="" className='inline-block mx-8 text-xl' />
                  <h2 className={item.isDone? "line-through inline-block" : "inline-block"}>{item.todo}</h2>
                </div>
                <div className="buttons">
                  <button onClick={handleEdit} name={item.todo} className='bg-zinc-600/60 text-xl rounded-2xl px-6 py-1 mx-3 active:bg-zinc-700/60 '>EDIT</button>
                  <button onClick={handleRemove} name={item.todo} className='bg-red-600/60 text-xl rounded-2xl px-6 py-1 mx-3  active:bg-red-800/60 '>REMOVE</button>
                </div>
              </div>
              })}

            </div>

          </div>

        </div>

      </div>
    </>
  )
}

export default App
