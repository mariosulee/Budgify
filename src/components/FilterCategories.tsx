import type { ChangeEvent } from "react"
import { categories } from "../data/categories"
import { useBudget } from "../hooks/useBudget"

export default function FilterCategories() {

    const{dispatch}=useBudget()


    const handleChange= (e:ChangeEvent<HTMLSelectElement>) => {
        dispatch({type:'add-filter-category', payload:{id:e.target.value}})
    }


    return(
        <>
        
            <div className="bg-white shadow-lg rounded-lg p-2 px-10 mb-5 ">
                <form>

                    <div className=" flex flex-col md:flex-row md:items-center gap-5 ">
                        
                        <select id="category" className="bg-slate-50 p-2 flex-1 rounded"
                        onChange={handleChange}>
                            <option value="">All categories</option>
                            {categories.map(cat=> (
                                <option key={cat.id} value={cat.id}>{cat.name}</option>
                            ))}

                        </select>



                    </div>

                </form>
            </div>
        </>

    )
}