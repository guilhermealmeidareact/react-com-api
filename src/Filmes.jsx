import { useState, useEffect } from 'react'

function Filmes() {
    const [filmes, setFilmes] = useState([])

    useEffect(() => {
        async function buscar() {
            const resposta = await fetch("https://api.themoviedb.org/3/movie/popular?api_key=63e3596af3c34524da905ed0d565e65f&language=pt-BR")
            const dados = await resposta.json()
            setFilmes(dados.results)
        }

        buscar()
    }, [])

    return (
        <div>
            <h2>Filmes Populares</h2>
            <ul>
                {filmes.map(filme => (
                    <li key={filme.id}>{filme.title} / {filme.vote_average}</li>
                ))}
            </ul>
        </div>
    )
}

export default Filmes;