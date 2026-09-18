import "./QuestDescriptionCard.css"
import type { Quest } from "../../types/Quest"
import QuestReadyButton from "./QuestReadyButton"
import { calculateRewardsFromQuest } from "../../utils/calculateQuestRewards" // Rewards caluclating importieren

import questXpRewardsIcon from "../../assets/questLogPageAssets/questXpRewardsIcon.svg"
import questGemsRewardIcon from "../../assets/questLogPageAssets/questGemsRewardIcon.svg"
import questCoinsRewardIcon from "../../assets/questLogPageAssets/questCoinsRewardIcon.svg"
import questCoinsRewardFill from "../../assets/questLogPageAssets/questCoinsRewardFill.svg"

type QuestDescriptionCardProps = {
selectedQuest:Quest | null
onReadyClick: () => void 
currentLevel: number

}



function QuestDescriptionCard(props: QuestDescriptionCardProps) {


const descriptionRewards = props.selectedQuest   
  ? calculateRewardsFromQuest(props.selectedQuest, props.currentLevel)
  : null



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
 <h3> {descriptionRewards ? "Quest Rewards" : "no rewards available"}</h3>

<div className="RewardsSection">



 <div className="rewardSlots">

  {descriptionRewards ? (
     <>
 <div className="rewardsSlot">
   <img
    className="xpRewardIcon"
    src={questXpRewardsIcon}
    alt=""
  />
  {descriptionRewards?.xp}
  </div>



 <div className="rewardsSlot">
   <img
    className="gemsRewardIcon"
    src={questGemsRewardIcon}
    alt=""
  />
  {descriptionRewards?.gems}
  </div>

 <div className="rewardsSlot">
  
      <div className="coinIconWrapper">
    <img
      className="coinsRewardIcon"
      src={questCoinsRewardIcon}
      alt=""
    />

    <img
      className="coinsRewardFill"
      src={questCoinsRewardFill}
      alt=""
    />
  </div>

  
  {descriptionRewards?.coins}
  </div>
</>
) : null}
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