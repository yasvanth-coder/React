import { useContext } from 'react'
import { counterContext } from '../context/context'
const Component1 = () => {
  const count = useContext(counterContext)
  return (
    <div>
      component: {count}
    </div>
  )
}

export default Component1
