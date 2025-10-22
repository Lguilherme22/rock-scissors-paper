import "./Player.css"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

const Player = ({ fun, numero, selected }) => {
  const items = [
    { id: "pedra", icon: "fa-hand-rock", label: "Pedra" },
    { id: "papel", icon: "fa-hand-paper", label: "Papel" },
    { id: "tesoura", icon: "fa-hand-scissors", label: "Tesoura" },
  ]

  return (
    <div className='player-container' id={numero === "2" ? "blue" : "red"}>
      <div className="title">
        <h1>Jogador {numero}</h1>
        <h2>Escolha sua jogada</h2>
      </div>
      <div className="inputs">
        {items.map(item => (
          <label
            key={item.id}
            className={selected === item.id ? "selected" : ""}
          >
            <input
              type="radio"
              name={"mao" + numero}
              value={item.id}
              checked={selected === item.id}
              onChange={() => fun(item.id)}
            />
            <FontAwesomeIcon icon={["fas", item.icon]} />
            <p>{item.label}</p>
          </label>
        ))}
      </div>
    </div>
  )
}

export default Player
