import "./CurrencyDisplay.css"


type CurrencyDisplayProps = {
    icon: string
    amount: number
    
}


function CurrencyDisplay(props: CurrencyDisplayProps) {
    return (
        <div className="currency-display">
            <span>{props.icon} {props.amount} </span>
        </div>
    )



}
export default CurrencyDisplay