import Button from "./evento/Button"

function Pikachu(){
    function primeiroPikachu(){
        console.log(`Gerivaldo`)
    }
    return(
        <>
            <p>Clique para ver o nome do Pikachu</p>
            <Button event ={primeiroPikachu} text="Pikachu"/>
        </>
    )
}

export default Pikachu 