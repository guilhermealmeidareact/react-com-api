import { useState } from 'react'

function Contador() {
    const [contador, setContador] = useState(0)

    function incrementar() {
        if (contador < 10) {
            setContador(contador + 1)
        }
    }

    function decrementar() {
        if (contador > 0) {
            setContador(contador - 1)
        }
    }

    return (
        <div>
            <p>{contador}</p>
            <button onClick={incrementar}>+</button>
            <button onClick={decrementar}>-</button>
        </div>
    )
}

export default Contador;