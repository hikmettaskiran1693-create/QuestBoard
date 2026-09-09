import "./AdventureButton.css"

type AdventureButtonProps = {
onAdventureButtonClick: () => void
}

function AdventureButton(props: AdventureButtonProps) {
function handleClick() {
props.onAdventureButtonClick()
}

return (
<button className="AdventureButton" onClick={handleClick}>
      Start your Adventure
    </button>

) 
}
export default AdventureButton
