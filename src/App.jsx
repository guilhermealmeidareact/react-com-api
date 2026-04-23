import Header from './Header.jsx'
import Contador from './Contador.jsx';
import Filmes from './Filmes.jsx'

function App() {
    return (
        <div>
            <Header titulo="BloGui" />
            <Header titulo="Outro Site" />
            <Contador />
            <Filmes />
        </div>
    )
}

export default App;