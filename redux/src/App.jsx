import './App.css'
import Navbar from './assets/components/Navbar.jsx'
import { useSelector } from 'react-redux'
import { useDispatch } from 'react-redux'
import { increment, decrement } from '../redux/counter/counterSlice.js'

function App() {
  const count = useSelector((state) => state.counter.value)
  const dispatchEvent = useDispatch()
  return (
    <>
      <Navbar />
      
      <div>
        <button onClick={() => dispatchEvent(decrement())}>-</button>
        currently count is: {count}
          <button onClick={() => dispatchEvent(increment())}>+</button>
      </div>
    </>
  )
}

export default App
