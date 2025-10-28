import { useState } from 'react'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
       usestate={count}
       <button onClick={() => setCount(count+1)}>Enter number</button>
        
    </>
  )
}

export default App
