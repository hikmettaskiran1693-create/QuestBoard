import "./AdventureButton.css"
import AdventureButtonFill from "../../assets/homePageAssets/AdventureButtonFill.svg"
import AdventureButtonBorder from "../../assets/homePageAssets/AdventureButtonBorder.svg"

type AdventureButtonProps = {
onAdventureButtonClick: () => void
}

function AdventureButton(props: AdventureButtonProps) {
function handleClick() {
props.onAdventureButtonClick()
}

return (
<>
<div className="AdventureButtonContainer">

 <img
            src={AdventureButtonFill}
            className="AdventureButtonFill"
            alt=""
            />

            <img
            src={AdventureButtonBorder}
            className="AdventureButtonBorder"
            alt=""
            />

</div>






<button className="AdventureButton" onClick={handleClick}>
      Start your Adventure
    </button>





</>
) 
}
export default AdventureButton
