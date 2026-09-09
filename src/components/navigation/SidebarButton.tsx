import "./SidebarButton.css"


type SidebarButtonProps = {
  text: string
  onPageChange: (page: string) => void
  active: boolean
}

function SidebarButton(props: SidebarButtonProps) {
  function handleClick() {
    props.onPageChange(props.text)
  }

  return (
    <button onClick={handleClick}
      className={props.active ? "SidebarButton active" : "SidebarButton"}>
      
    {props.text}
    </button>
  )




}

export default SidebarButton