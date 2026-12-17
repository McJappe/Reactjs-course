import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const greeting = <p>Welcome to React Basics Course!</p>

  return greeting
}

export default App
