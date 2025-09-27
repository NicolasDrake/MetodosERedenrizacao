import './App.css'
import Sindaquil from './componentes/Sindaquil'
import Totodile from './componentes/Totodile'
import Condicional from './componentes/Condicional'
import Evento from './componentes/Evento'
import Charizard from './componentes/Charizard'
import Pikachu from './componentes/Pikachu'

function App() {
  return (
    <div className='app'>
      <h1>Renderização de Condição</h1>
      <Condicional/>
      <Evento/>
      <Charizard/>
      <Totodile/>
      <Pikachu/>
      <Sindaquil/>
    </div>
  )
}

export default App
