import SidebarButton from "./SidebarButton"
import "./Sidebar.css"
import { navigationThemes } from "./navigationTheme"
import type { NavigationPage } from "./navigationTheme"

type SidebarProps = {
    currentPage: NavigationPage // currentPage darf nur mit gültigem Schlüssel von navigationTheme sein
  onPageChange: (page: NavigationPage) => void
}



function Sidebar(props: SidebarProps) {

const theme = navigationThemes[props.currentPage]

const navigationPages = [
  "Home",
  "Todays Adventure",
  "Quest Log",
  "Character"
]

const activeIndex = navigationPages.indexOf(props.currentPage)

    return (

    <div className="sidebar">


    <img
        src={theme.sidebarLog}
        className="SidebarBackground"
        alt=""
    />


<div className="ActiveSwitcher"
style={{
    transform: `translateY(${activeIndex*120}px)`
  }}
>
    <img src={theme.activeSideScrollFill} alt="" />
</div>



         <SidebarButton     // HOMEPAGE BUTTON
         text="Home"
         active= {props.currentPage === 'Home'}
         onPageChange={props.onPageChange}
         icon={theme.homeLogoButton}
  />

    <SidebarButton  // Todays Adventure BUTTON
         text="Todays Adventure"
         active= {props.currentPage === 'Todays Adventure'}
         onPageChange={props.onPageChange}
         icon={theme.adventureLogoButton}
  />
    <SidebarButton  // Quest Log BUTTON
         text="Quest Log"
         active= {props.currentPage === 'Quest Log'}
         onPageChange={props.onPageChange}
         icon={theme.questLogoButton}
  />

    <SidebarButton // Character BUTTON
         text="Character"
         active= {props.currentPage === 'Character'}
         onPageChange={props.onPageChange}
         icon={theme.characterLogoButton}
  />


</div>

    )
}

export default Sidebar
