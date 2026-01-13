import { useState, useEffect } from 'react'
import './App.css'
import axios from 'axios'

function App() {
  const [jokes, setJokes] = useState([])

  useEffect(() => {
    axios.get("/api/jokes")
      .then(response => setJokes(response.data))
      .catch(error => console.log("Error fetching jokes:", error))
  })

  return (
    <>
      <h1 className="flex flex-wrap">Chai aur Full stack</h1>

      <p className="m-[2rem]">JOKES: {jokes.length}</p>

      {
        jokes.map((joke) => (
          <div key={joke.id}>
            <h3>{joke.id}</h3>
            <p>{joke.joke}</p>
          </div>
        ))
      }
    </>
  )
}
export default App
