import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://infotechweb.com.br/sistema" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://nuvem.infotechweb.com.br" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Projeto Guilherme</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          O número do contador é {count}
        </button>
        <p>
          Edite o arquivo do diretório <b>src/App.tsx</b> e salve para ver as alterações
        </p>
      </div>
      <p className="read-the-docs">
        Click sobre o ícone do React para ler a documentação
      </p>
    </>
  )
}

export default App
