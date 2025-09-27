import Button from "./evento/Button"

function Evento(){
    function primeiroEvento(){
        console.log(`primeiro evento`)
    }
    return(
        <>
            <p>Clique para disparar um evento</p>
            <Button event ={primeiroEvento} text="Primeiro Disparo"/>
        </>
    )
}

export default Evento