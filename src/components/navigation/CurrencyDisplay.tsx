import "./CurrencyDisplay.css"


type CurrencyDisplayProps = {
    icon: string
    amount: number
    currencyBackground: string
    
}


function CurrencyDisplay(props: CurrencyDisplayProps) {
    return (
        <div className="currency-display"
        style={{
            backgroundColor: props.currencyBackground
        }}
        
        >
             <img src={props.icon} 
             className="currency-icon"
             alt="" 
             />

            <span>{props.amount}</span>
        </div>
    )



}
export default CurrencyDisplay