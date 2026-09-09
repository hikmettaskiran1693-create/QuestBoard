import "./QuestDescriptionCard.css"
import type { Quest } from "../../types/Quest"
import QuestReadyButton from "./QuestReadyButton"


type QuestDescriptionCardProps = {
selectedQuest:Quest | null
onReadyClick: () => void 


}



function QuestDescriptionCard(props: QuestDescriptionCardProps) {





return (
<>
<div className="descriptionPanel">


<div className="InfoSection">
<div className="descriptionHeader">
 <h3>{props.selectedQuest ? props.selectedQuest.title : "Select a Quest" }</h3>
<h4>{props.selectedQuest ? props.selectedQuest.location : "select a platform..." }</h4>
</div>

<div className="descriptionPanelDetails">
 <h3>{props.selectedQuest ? props.selectedQuest.description : "Choose a quest to see its details." }</h3>
</div>
</div>

<div className="descriptionPanelRewards">
 <h3>no rewards available</h3>

<div className="RewardsSection">

 <div className="rewardSlots">
 <div className="rewardsSlot"></div>
 <div className="rewardsSlot"></div>
 <div className="rewardsSlot"></div>


 </div>
</div>

</div>

<div className="readyButtonSection">
    {props.selectedQuest ? <QuestReadyButton 
  onReadyClick={props.onReadyClick}
/> : null}
 </div>
 
</div>
</>
)
}


export default QuestDescriptionCard