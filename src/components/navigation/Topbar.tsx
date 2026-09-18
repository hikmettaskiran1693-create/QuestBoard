import SettingsButton from "./SettingsButton"
import "./Topbar.css"
import CurrencyDisplay from "./CurrencyDisplay"
import type { NavigationPage } from "./navigationTheme"
import { navigationThemes } from "./navigationTheme"
import gemIcon from "../../assets/navigationAssets/gemIcon.svg"
import coinIcon from "../../assets/navigationAssets/coinIcon.svg"
import settingIcon from "../../assets/navigationAssets/settingIcon.svg"

type TopbarProps = {
  onSettingsClick: () => void
  coins: number
  gems: number
  currentPage: NavigationPage
}

function Topbar(props: TopbarProps) {


const theme = navigationThemes[props.currentPage]

  return (
    
    <div className="Topbar">
      
      
      <CurrencyDisplay icon={gemIcon}
       amount={props.gems}
       currencyBackground={theme.gemBackground}
       />
       <CurrencyDisplay icon={coinIcon}
        amount={props.coins}
         currencyBackground={theme.coinBackground}
        />
      


      <SettingsButton onSettingsClick=
      {props.onSettingsClick}
      icon ={settingIcon}
      settingsBackground={theme.settingsBackground}
      
      />
  

   </div>


   
  )
}

export default Topbar