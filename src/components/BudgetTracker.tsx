import AmountDisplay from "./AmountDisplay";

import { useMemo } from "react";
import { useBudget } from "../hooks/useBudget";
import {CircularProgressbar, buildStyles} from 'react-circular-progressbar'
import 'react-circular-progressbar/dist/styles.css'



export default function BudgetTracker(){

    const{state, dispatch}=useBudget();

    const totalGastado=useMemo( () => state.expenses.reduce( (total, exp) => exp.amount +total, 0),[state.expenses])
    
    const available= +(state.budget - totalGastado).toFixed(2)

    const percentage=+((totalGastado/state.budget)*100).toFixed(1) //un decimal maximo

    return(
        <>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            <div className="flex justify-center"> {/* esot es para centrar la imagen */}
                <CircularProgressbar
                    value={percentage}
                    styles={buildStyles({
                        pathColor: percentage>=100 ? '#DC2626' : '#3B82F6',   //la parte utilizada
                        trailColor: '#F5F5F5',  //la parte no utilizada
                        textSize: 8,
                        textColor: percentage>=100 ? '#DC2626' :'#3B82F6'   
                    })}
                    text={`${percentage}% Spent`}
                ></CircularProgressbar>
            </div>

        

            <div className="flex flex-col justify-center items-center gap-8">
                  

                <AmountDisplay  //lo paso como props
                    label={"Budget"}
                    amount={state.budget}
                /> 
                <AmountDisplay 
    
                    label={"Available"} 
                    amount={available}
                /> 
                <AmountDisplay 
                    label={"Spent"}
                    amount={totalGastado}
                /> 

                <button type="button" className="bg-pink-600 w-50 p-2 mt-10 text-white uppercase font-bold rounded-lg"
                 onClick={() => dispatch({type: 'reset-app'})}>
                    reset app
                </button> 

              


            </div>

        </div>
        </>
    )
}


