type ValuePiece = Date | null;
export type Value = ValuePiece | [ValuePiece, ValuePiece];

// gasto una vez se almacena
export type Expense={
    id:string,
    name:string,
    amount:number,
    category:string,
    date: Value
}

// gasto temporal sin id
export type DraftExpense= Omit<Expense,'id'>  //tiene todos los argumentos de Expense menos el id

export type Category={
    id:string,
    name:string,
    icon:string
}