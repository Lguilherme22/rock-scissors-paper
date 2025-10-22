import './App.css'
import { useState } from 'react'
import { library } from '@fortawesome/fontawesome-svg-core'
import { fas } from '@fortawesome/free-solid-svg-icons'
import Player from './components/Player'

library.add(fas)

function App() {
  const [player1, setPlayer1] = useState("")
  const [player2, setPlayer2] = useState("")

  const handlePlayer = (playerNumber, value) => {
    if (playerNumber === 1) setPlayer1(value)
    if (playerNumber === 2) setPlayer2(value)
  }

  if (!player1) {
    return (
      <Player
        fun={(value) => handlePlayer(1, value)}
        numero="1"
        selected={player1}
      />
    )
  }

  if (!player2) {
    return (
      <Player
        fun={(value) => handlePlayer(2, value)}
        numero="2"
        selected={player2}
      />
    )
  }

  return (
    <div className="results">
      <h1>escolhas</h1>
      <p>p1: {player1}</p>
      <p>p2: {player2}</p>
    </div>
  )
}

export default App
