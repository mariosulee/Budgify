type AmountDisplayProps={
    label?:string,
    amount:number
}

export default function AmountDisplay( {label,amount}:AmountDisplayProps){
    
    // Clase condicional: rojo si es negativo, azul si no
    const color = amount < 0 ? 'text-red-600' : 'text-blue-400'
    
    return(
        <>
        <p className="text-2xl text-blue-400 font-black">
            <span>{label && `${label}: `}</span>
            
            <span className={`font-black  ${color}` } >{amount} €</span>
        </p>
        
        </>

    )
}