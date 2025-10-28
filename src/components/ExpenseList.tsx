import { useMemo } from "react"
import { useBudget } from "../hooks/useBudget"
import AmountDisplay from "./AmountDisplay"
import { categories } from "../data/categories"
import {
    LeadingActions,  //son las acciones q vienen del lado IZQ
    SwipeAction,SwipeableList,SwipeableListItem,
    TrailingActions  //son las acciones q vienen del lado DCHO
} from 'react-swipeable-list'
import "react-swipeable-list/dist/styles.css"





export default function ExpenseList() {
  const { state, dispatch } = useBudget()

  const filteredExpenses= state.currentCategory ? 
      state.expenses.filter(e => e.category===state.currentCategory)
      : state.expenses

  const isEmpty = useMemo(() => filteredExpenses.length === 0, [filteredExpenses])



  return (
    <SwipeableList>
      {isEmpty ? (
        <div className="text-center py-10">
          <p className="text-gray-600 text-2xl font-bold">There are no expenses yet</p>
        </div>
      ) : (
        filteredExpenses.map((ex) => {
          const categoryInfo = categories.find((cat) => cat.id === ex.category[0]);

          // Funciones que usan la variable ex deben estar dentro del map
          const leadingActions = () => (
            <LeadingActions>
              <SwipeAction onClick={() => dispatch({type: 'get-expense-by-id', payload:{id:ex.id}})}>
                Update
              </SwipeAction>
            </LeadingActions>
          );

          const trailingActions = () => (
            <TrailingActions>
              <SwipeAction
                onClick={() => dispatch({ type: 'delete-expense', payload: { id: ex.id } })}
                destructive={true}
              >
                Delete
              </SwipeAction>
            </TrailingActions>
          );

          return (
            <SwipeableListItem
              key={ex.id}
              leadingActions={leadingActions()}
              trailingActions={trailingActions()}
              maxSwipe={150} 
            >
              <div className="bg-white flex gap-5 items-center shadow-lg p-10 w-full border-b border-gray-200 rounded-lg mb-3 transition-all duration-300 hover:shadow-2xl hover:scale-[1.02] hover:bg-blue-50">
                
                {/* ICONO */}
                <div>
                  <img src={`/icono_${categoryInfo?.icon}.svg`} alt="expense icon" className="w-20" />
                </div>

                {/* INFORMACIÓN */}
                <div className="flex-1 space-y-3">
                  <p className="text-sm font-bold uppercase text-slate-500">{categoryInfo?.name}</p>
                  <p className="font-bold text-lg">{ex.name}</p>
                  <p className="text-slate-600 text-sm">
                    {Array.isArray(ex.date)? '': ex.date ? new Date(ex.date).toLocaleDateString('es-ES', {day: 'numeric',month: 'long',year: 'numeric',}): ''}
                  </p>

                </div>


                {/* AMOUNT */}
                <AmountDisplay amount={ex.amount} />

              </div>
            </SwipeableListItem>
          );
        })
      )}
    </SwipeableList>
  )
}
