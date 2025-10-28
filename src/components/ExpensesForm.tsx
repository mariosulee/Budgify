import { categories } from "../data/categories"
import DatePicker from "react-date-picker"
import 'react-date-picker/dist/DatePicker.css'
import 'react-calendar/dist/Calendar.css'
import { useState, useEffect } from "react"
import type { DraftExpense } from "../types"
import type { Value } from "../types"
import ErrorMessage from "./ErrorMessage"
import { useBudget } from "../hooks/useBudget"

export default function ExpensesForm(){


    //ESTADOS LOCALES
    
    const[expense,setExpense]=useState<DraftExpense>({
        amount:0,
        name:'',
        category:'',
        date:new Date()
    })

    const[error, setError]=useState('')
    const{dispatch, state}=useBudget()

    useEffect( ()=> {

        if(state.editingId){
            const editingExpense=state.expenses.filter( e => e.id===state.editingId)[0]
            //retorna un array por eso le pongo posicion [0]
        
            setExpense(editingExpense)
        }  
        
    }, [state.editingId])



    const handleChangeDate= (value:Value) => {
        setExpense({
            ...expense,
            date:value
        })
    }

    const handleChange= (e:React.ChangeEvent<HTMLInputElement> | React.ChangeEvent<HTMLSelectElement>) =>{
        const {name, value}=e.target
        const isAmountField=['amount'].includes(name)  //retorna true si estamos escribiendo en amount
        
        setExpense({
            ...expense,
            [name]:isAmountField ? +value :value
        })
    }


    const handleSubmit= (e:React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if(Object.values(expense).includes('')){  //convierte el objeto expense a un array y comprueba si alguno valor es una cadena vacia
            setError('All fields need to be filled in ')
            return
        }

        // agregar un nuevo gasto O ACTUALIZARLO
        if(state.editingId){
            dispatch( {type:'update-expense', payload:{expense: {id: state.editingId, ...expense}}})  //le paso el id del editingId y el resto lo dejo como estaba del estado con ...

        }
        
        else{       //seria un nuevo gasto
            dispatch({type:'add-expense', payload: {expense}})  //le paso el estado local como payload para vincularlo al global

        }

    }
    

    return(
        <>
            <form className="space-y-5" onSubmit={handleSubmit}>
                <legend className="uppercase text-center text-2xl font-black border-b-4 border-blue-400 py-2">
                    {state.editingId ? <p className="text-green-500">Update Expense</p> : <p>New expense</p>}</legend>

                {error && <ErrorMessage>{error}</ErrorMessage>}




                <div className="flex flex-col gap-2">
                    
                    <label htmlFor="name"className="text-xl mt-3">Name of the expense:</label>
                    <input type='text' id="name" className="bg-slate-100 p-2 placeholder-gray-400" name="name" placeholder="e.g. Groceries, Rent, Transport..."
                    value={expense.name}
                    onChange={handleChange}></input>
                
                    <label htmlFor="amount"className="text-xl mt-3">Amount in euros: </label>
                    <input type='number' id="amount" className="bg-slate-100 p-2 placeholder-gray-400" name="amount" placeholder="€"
                    value={expense.amount}
                    onChange={handleChange}>
                    </input>
                
                    <label htmlFor="category"className="text-xl mt-3">Category:</label>
                    <select id="category" className="bg-slate-100 p-2" name="category" 
                    value={expense.category}
                    onChange={handleChange}>
                        <option value=""></option>
                        {categories.map( cat => (
                            <option key={cat.id} value={cat.id}>
                                {cat.name}
                            </option>
                        ))}
                    </select>

                    <label htmlFor="amount"className="text-xl mt-3">Date of the expense:</label>
                    <DatePicker
                        className="bg-slate-100 p-2 border-0"
                        value={expense.date}
                        onChange={handleChangeDate}
                    />
                
                   


                    <input type='submit' className="mt-5 bg-blue-400 w-full p-2 text-white uppercase font-bold rounded-lg hover:bg-blue-950" value="add"></input>
                
                    

                </div>

            </form>


        </> 
    )
}