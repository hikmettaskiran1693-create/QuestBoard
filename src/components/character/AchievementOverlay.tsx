import "./AchievementOverlay.css"


type AchievementOverlayProps = {
onAchievementXButtonClick: () => void  // Achievement schließen mit "X"
}

function AchievementOverlay(props: AchievementOverlayProps){

    return(
    <>
    <div className="AchievementOverlay_Backdrop">

<div className="AchievementOverlay_Overlay">


<div className="AchievementOverlayParent">

    <div className="AchievementOverlay_Message">
    <p>Coming Soon...</p>
</div>

<div className="AchievementOverlayCloseX">   
    <button className="AchievementOverlayXButton" onClick={props.onAchievementXButtonClick}>X</button>
</div>





</div>
</div>
</div>
    
    </>
    )
}


export default AchievementOverlay