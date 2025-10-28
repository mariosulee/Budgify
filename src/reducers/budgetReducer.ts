import type { DraftExpense, Expense, Category } from "../types"
import {v4 as uuidv4} from 'uuid'

export type budgetActions=
{ type: 'add-budget', payload: {budget:number} } |
{ type: 'show-modal'} |
{ type:'close-modal'} |
{ type: 'add-expense', payload:{expense:DraftExpense}} | //no tiene id, eso se genera en el reducer
{ type:'delete-expense', payload:{id:Expense['id']}} |  // lo q sea que tenga Expense en su campo id
{ type: 'get-expense-by-id', payload: {id:Expense['id']}} |
{ type: 'update-expense', payload: {expense:Expense}} |
{ type: 'reset-app'} |
{type: 'add-filter-category', payload:{id:Category['id']}}





//PARA EL LOCAL STORAGE

const initialBudget=():number =>{
    const localStorageNumber=localStorage.getItem('budget')
    return localStorageNumber ? +localStorageNumber : 0  //si hay algo, retornarlo en numero (porque localStorage devuelve string ), 
                                                        // y en caso contrario comiena en 0
}

const initialExpenses=():Expense[] => {
    const localStorageExpenses=localStorage.getItem('expenses')
    return localStorageExpenses ? JSON.parse(localStorageExpenses) : []
}





export type BudgetState={
    budget:number,
    modal:boolean
    expenses: Expense[],
    editingId: Expense['id'],
    currentCategory: Category['id']
}

export const initialState:BudgetState ={
    budget:initialBudget() ,    //cambio
    modal:false,
    expenses:initialExpenses(),   //cambio
    editingId: '' ,
    currentCategory: ''
}



const createExpense=(draft:DraftExpense) : Expense =>{  //tiene que retornar un expense
    return{
        ...draft,
        id: uuidv4()
    }
}


export const budgetReducer=(
    state:BudgetState = initialState,
    action:budgetActions
    ) => {

    if(action.type==='add-budget'){
        return{
            ...state,
            budget:action.payload.budget
        }
    }


    if(action.type==='show-modal'){
        return{
            ...state,
            modal:true
        }
    }

    if(action.type==='close-modal'){
        return{
            ...state,
            modal:false,
            editingId:''
        }
    }


    if(action.type==='add-expense'){

        const expense=createExpense(action.payload.expense)
        return{
            ...state,
            expenses: [...state.expenses, expense],
            modal:false
        }
    }



    if(action.type==='delete-expense'){
        return{
            ...state,
            expenses: state.expenses.filter( ex => ex.id !== action.payload.id )
        }
    }



    if(action.type==='get-expense-by-id'){
        return{
            ...state,
            editingId: action.payload.id,
            modal:true
        }
    }


    if(action.type==='update-expense'){
        return{
            ...state,

            //hay q identificar cual estamos actualizando 
            expenses:state.expenses.map( e => e.id===action.payload.expense.id ? action.payload.expense : e ),
            modal:false,
            editingId: ''
        }
    }


    if(action.type==='reset-app'){
        return{
            ...state,
            budget:0,    
            expenses:[],   
        }
    }



    if(action.type==='add-filter-category'){

        return{
            ...state,
            currentCategory: action.payload.id
        }
    }









    return state;
}
