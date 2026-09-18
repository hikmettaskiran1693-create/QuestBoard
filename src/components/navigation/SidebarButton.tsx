import "./SidebarButton.css"
import type { NavigationPage } from "./navigationTheme"

type SidebarButtonProps = {
  text: NavigationPage
  onPageChange: (page: NavigationPage) => void
  active: boolean
  icon: string
}

function SidebarButton(props: SidebarButtonProps) {
  function handleClick() {
    props.onPageChange(props.text)
  }

  return (
    <button onClick={handleClick}
      className={props.active ? "SidebarButton active" : "SidebarButton"}>
      
      <img
    src={props.icon}
    alt=""
     />
    </button>
  )




}

export default SidebarButton