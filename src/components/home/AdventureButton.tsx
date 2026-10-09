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

const orbitPath = "M445 0C453.837 0 461 7.16344 461 16V19.9668L513.066 72.0332L461 124.1V125C461 133.837 453.837 141 445 141H69C60.1745 141 53.0179 133.854 53 125.033L0 72.0332L53 19.0332V16C53 7.16345 60.1634 3.06022e-07 69 0H445Z";

return (
<>

<div className="AdventureButtonStyleParent">

<div className="AdventureButtonOrbit">

    <svg
        className="AdventureButtonOrbitSvg"
        viewBox="0 0 514 141"
        aria-hidden="true"
    >

        {/* Weicher magischer Lichtschein */}
        <path
            className="AdventureButtonGlow"
            d={orbitPath}
            pathLength="1000"
        />

        {/* Dezenter Lichtkern */}
        <path
            className="AdventureButtonTrail"
            d={orbitPath}
            pathLength="1000"
        />

    </svg>

    {/* Magische Partikel */}
    <span className="AdventureMagicParticle particle1">✦</span>
    <span className="AdventureMagicParticle particle2">✧</span>
    <span className="AdventureMagicParticle particle3">✦</span>

</div>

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

</div>






</>
) 
}
export default AdventureButton
