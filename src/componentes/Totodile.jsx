import Button from "./evento/Button"

function Totodile(){
    function primeiroTotodile(){
        console.log(`Vinicius`)
    }
    return(
        <>
            <p>Clique para ver o nome do Totodile</p>
            <Button event ={primeiroTotodile} text="Totodile"/>
        </>
    )
}

export default Totodile