import { useState } from 'react'
import './App.css'
import { Button } from './components/ui/Button'
import { PlusIcon } from './components/icons/PlusIcon'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Button startIcon={<PlusIcon size="md"/>} size="sm" variant="primary" text="Share"/>
      <Button size="md" variant="secondary" text="Add Content"/>
      <Button size="lg" variant="secondary" text="Add Content"/>
    </>
  )
}

export default App
