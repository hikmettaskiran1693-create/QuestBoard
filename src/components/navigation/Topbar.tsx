import SettingsButton from "./SettingsButton"
import "./Topbar.css"
import CurrencyDisplay from "./CurrencyDisplay"

type TopbarProps = {
  onSettingsClick: () => void
  coins: number
  gems: number
}

function Topbar(props: TopbarProps) {
  return (
    
    <div className="Topbar">
      
      
      <CurrencyDisplay icon="💎" amount={props.gems} />
       <CurrencyDisplay icon="🪙" amount={props.coins}/>
      


      <SettingsButton onSettingsClick={props.onSettingsClick} />
  

   </div>


   
  )
}

export default Topbar