
import { useState, useMemo } from "react"
import { useBudget } from "../hooks/useBudget"

export default function Form() {

    const[budget,setBudget]=useState(0)  //estado local para controlled input

    const{dispatch}=useBudget() //uso mi custom hook
    
    const handleChange= (e: React.ChangeEvent<HTMLInputElement>) => {
        e.preventDefault()
        setBudget(e.target.valueAsNumber)
    }

    const isNotValid= useMemo( () => {
        return isNaN(budget)  || budget<=0 //devuelve true si el numero no vale
    }, [budget])

    
    const handleSubmit= (e:React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        dispatch( {type:'add-budget', payload: {budget}})  //MUY IMPORTANTE: CUANDO SE PULSA EL SUBMIT SE TOMA EL VALOR DEL ESTADO LOCAL budget Y SE MANDA AL ESTADO GLOBAL CON dispatch
    }

    
    return(
        <form className="space-y-5" onSubmit={handleSubmit}>

            
            <label className="text-2xl text-blue-400 font-bold text-center ">Set a monthly budget in euros:</label>
            <input type="number" className="w-full bg-gray-200 p-2 rounded-lg mx-auto mt-3 placeholder-gray-500" placeholder="example: 2000€" 
            name="budget" id="budgetID" 
            value={budget} onChange={handleChange}/>

            <input type="submit" value='set budget' className="bg-gray-800 hover:bg-blue-900 w-full p-2 text-white font-black uppercase disabled:opacity-40" 
            disabled={isNotValid}/>


        </form>
    )
}
