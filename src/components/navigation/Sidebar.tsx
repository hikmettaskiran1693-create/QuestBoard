import SidebarButton from "./SidebarButton"
import "./Sidebar.css"


type SidebarProps = {
    currentPage: string
  onPageChange: (page: string) => void
}



function Sidebar(props: SidebarProps) {

    return (

    <div className="sidebar">

         <SidebarButton     // HOMEPAGE BUTTON
         text="Home"
         active= {props.currentPage === 'Home'}
         onPageChange={props.onPageChange}
  />

    <SidebarButton  // Todays Adventure BUTTON
         text="Todays Adventure"
         active= {props.currentPage === 'Todays Adventure'}
         onPageChange={props.onPageChange}
  />
    <SidebarButton  // Quest Log BUTTON
         text="Quest Log"
         active= {props.currentPage === 'Quest Log'}
         onPageChange={props.onPageChange}
  />

    <SidebarButton // Character BUTTON
         text="Character"
         active= {props.currentPage === 'Character'}
         onPageChange={props.onPageChange}
  />


</div>

    )
}

export default Sidebar
