import Button from "./evento/Button"

function Sindaquil(){
    function primeiraSindaquil(){
        console.log(`Catapimbas`)
    }
    return(
        <>
            <p>Clique para ver o nome do Sindaquil</p>
            <Button event ={primeiraSindaquil} text="Sindaquil"/>
        </>
    )
}

export default Sindaquil