import "./CharacterOverlay.css"


type CharacterOverlayProps = {
onCharacterXButtonClick: () => void  // Character schließen mit "X"

}

function CharacterOverlay(props: CharacterOverlayProps){


    return(
    <>
     <div className="CharacterOverlay_Backdrop">

<div className="CharacterOverlay_Overlay">


<div className="CharacterOverlayParent">

<div className="CharacterOverlay_Message">
    <p>Coming Soon...</p>
</div>

<div className="CharacterOverlayCloseX">   
    <button className="CharacterOverlayXButton" onClick={props.onCharacterXButtonClick}>X</button>
</div>




</div>
</div>
</div>
    </>
    )
}


export default  CharacterOverlay