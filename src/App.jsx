import './App.css'
import Perfil from './componentes/perfil.jsx'

function App() {
  return (
    <div className='App'>
      <h1> Trabalhando com Propriedades </h1>
      <Perfil 
        Nome = "Maria Isabel" 
        Idade = "20" 
        EstadoCivil = "Solteira"
        Telefone = "(13) 00000-0000"
        Cidade = "Itanhaem"
        Bairro = "Savoy"
        Foto = "https://wallpapercave.com/wp/wp6231922.jpg"
        Filme1 = "Guerreira do k-pop,  "
        Filme2 = "Festa no céu,"
        Filme3 = "Viva a vida é uma festa"
      />
    </div>
  )
}
export default App