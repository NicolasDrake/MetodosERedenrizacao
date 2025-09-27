import Button from "./evento/Button"

function Charizard(){
    function primeiroCharizard(){
        console.log(`Rodolfo`)
    }
    return(
        <>
            <p>Clique para ver o nome do charizard</p>
            <Button event ={primeiroCharizard} text="Charizard"/>
        </>
    )
}

export default Charizard