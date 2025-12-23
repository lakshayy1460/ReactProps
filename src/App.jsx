import { useState } from 'react'
import './App.css'
import Card from './components/Card'
import Button from './components/Button';

function App() {

  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
  }

  return (
    <div>
    <Button handleClick={handleClick} text="Click me">
      <h1>{count}</h1>
    </Button>

      {/* <Card name="Lakshay Sharma">
        <h1> BEST WEB DEV COURSE </h1>
        <p> Will be consistent in this course </p>
        <p> Will complete the course soon </p>
      </Card>
      <Card children="I am a Children of card">
        <p> My name is Lakshay Sharma</p>
      </Card> */}
    </div>
  )
}

export default App
