import { useState,useEffect } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [cards, setCards] = useState(0)
  const fetchData = async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts')
    const data = await response.json()
    setCards(data)
    console.log(data)
  }
  useEffect(() => {
    fetchData()
  }, [])
  return (
    <>
      <div className="container">
        {cards.map((card) => (
          <div className="card" key={card.id}>
            <h1>{card.title}</h1>
            <p>{card.body}</p>
          </div>
        ))} 
        <div className="card"></div>
      </div>
    </>
  )
}

export default App
