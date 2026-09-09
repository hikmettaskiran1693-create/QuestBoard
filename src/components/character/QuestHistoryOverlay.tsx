import "./QuestHistoryOverlay.css"


type QuestHistoryOverlayProps = {
onQuestHistoryXButtonClick: () => void  // QuestHistory schließen mit "X"
}

function QuestHistoryOverlay(props: QuestHistoryOverlayProps){

    return (

<>

 <div className="QuestHistoryOverlay_Backdrop">

<div className="QuestHistoryOverlay_Overlay">


<div className="QuestHistoryOverlayParent">

<div className="QuestHistoryOverlay_Message">
    <p>Coming Soon...</p>
</div>

<div className="QuestHistoryOverlayCloseX">   
    <button className="QuestHistoryOverlayXButton" onClick={props.onQuestHistoryXButtonClick}>X</button>
</div>




</div>
</div>
</div>


</>
    )
}


export default QuestHistoryOverlay