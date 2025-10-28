
import { useReducer, createContext, type ReactNode } from "react"
import { budgetReducer, initialState, type BudgetState } from "../reducers/budgetReducer"
import type { budgetActions } from "../reducers/budgetReducer"



// 0.5 DEFINICION DEL TIPO DEL CONTEXTO: mi contexto va a tener dos cosas, un state y un dispatch (cada una con sus tipos)
export type BudgetContextProps={
    state: BudgetState
    dispatch: React.ActionDispatch<[action: budgetActions]>
}


// 1. CREACIÓN DEL CONTEXTO
export const BudgetContext=createContext<BudgetContextProps>(null!);    //lo de null es para q desaparezca el error



// 2.5 TIPO DEL PROVIDER: el componente provider aceptará hijos React
type BudgetProviderProps={
    children:ReactNode  //tipo generico
}



// 3. COMPONENTE PROVIDER: es de donde vienen los datos, en este caso nuestro reducer
export const BudgetProvider= ( {children} :BudgetProviderProps ) => {

    const[state, dispatch]=useReducer(budgetReducer, initialState)


    // devolvemos el state y el dispatch para tener acceso a ambos. Las primeras llaves es para especificar codigo JS en el return y las segundas pq devuelves un objeto
    return(
        // debo vincular ambas funciones con el .   
        <BudgetContext.Provider 
            value={ {state, dispatch}}> 
                {children}
        </BudgetContext.Provider>
    )
}