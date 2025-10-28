import { TbPigMoney } from "react-icons/tb";
import Form from "./components/Form";
import { useBudget } from "./hooks/useBudget";
import { useEffect, useMemo } from "react";
import BudgetTracker from "./components/BudgetTracker";
import ExpenseModal from "./components/ExpenseModal";
import ExpenseList from "./components/ExpenseList";
import FilterCategories from "./components/FilterCategories";



function App() {

  const{state}=useBudget()  // ASI ACCEDO AL ESTADO GLOBAL

  const validBudget=useMemo( () => 
    state.budget>0
  ,[state.budget])


  useEffect( ()=> {
    localStorage.setItem('budget', state.budget.toString()) 
    localStorage.setItem('expenses', JSON.stringify(state.expenses) )
  }, [state])

  return (
    <>
      <header className=" relative bg-linear-to-tr from-blue-400 to-gray-800 py-3 max-h-72 shadow-lg rounded-b-xl px-10">
        <TbPigMoney className=" absolute right-15 top-1/2 -translate-y-1/2 text-6xl text-blue-50" />
        <h1 className="text-6xl text-white tracking-tight font-black text-center font-sans drop-shadow-sm">Budgify</h1>
        <p className=" text-sm mt-3 text-center text-blue-100 font-semibold font-sans ">an App by Mario Sulé</p>
        <p className="text-large italic mt-2 text-center text-blue-100 font-semibold font-sans">Track your monthly budget. Save, Spend and Master your money!</p>
      </header>

      
      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-lg mt-10 p-10">
        {validBudget ? <BudgetTracker/> : <Form/>}
      </div>


        {validBudget && (
          <main className="max-w-3xl mx-auto py-10 mb-10">
          
            <FilterCategories/>
            <ExpenseList/>

            <ExpenseModal/>
          </main>
        )}


        <footer className="relative bg-linear-to-tr from-blue-400 to-gray-800 mt-50 py-5">
                <div className="container mx-auto px-5">
                  <p className="text-white text-center text-lg mt-4 font-semibold">
                    Budgify - Mario Sulé Domínguez. All rights reserved © 2025
                  </p>
                </div>
        </footer>
        

      
      
      

    </>
  )
}

export default App
