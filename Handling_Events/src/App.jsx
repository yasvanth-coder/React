import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const handleClick=()=>{
    alert("hey i am clicked")
  }
  const handleMouseOver =()=>{
    alert("hey i am mouse over")
  }
  const [Name,setName] =useState("Yasvanth")
  const handleChange =(e)=>{
    //setName(e.target.value)
    setForm({...form, [e.target.name]: e.target.value})
    console.log(form)
  }
  const [form, setForm] = useState({
   //Name: "",
    Email: "",
    Password: ""
  })
  return (
    <>
      <div className="button">
        <button onClick={handleClick} >Click me</button>
      </div>
      <div className="red" onMouseOver={handleMouseOver}>
        i am a red dev
      </div>
      <input type="text" value={Name} onChange={(e) => setName(e.target.value)}/>
      <form>
        <input type="email" name="Email" placeholder='Email' value={form.Email} onChange={handleChange}/>
        <input type="password" name="Password" placeholder='Password' value={form.Password} onChange={handleChange}/>
      </form>
      {/* <div>
        <h1>Name: {form.Name}</h1>
        <h1>Email: {form.Email}</h1>
        <h1>Password: {form.Password}</h1>
      </div> */}
    </>
  )
}

export default App
