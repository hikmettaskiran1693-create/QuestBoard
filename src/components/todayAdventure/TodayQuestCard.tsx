import "./TodayQuestCard.css"
import type { Quest } from "../../types/Quest"
import adventureQuestEmpty from "../../assets/adventurePageAssets/adventureQuestEmpty.svg"
import adventureQuestActivePause from "../../assets/adventurePageAssets/adventureQuestActivePause.svg"
import adventureQuestCompleted from "../../assets/adventurePageAssets/adventureQuestCompleted.svg"

type TodayQuestCardProps = {
status: "default" | "active" | "completed"
onOpenQuestLogButtonClick: () => void
onPauseButtonClick: () => void
onResumeButtonClick: () => void
onChooseNextQuestButtonClick: () => void
hasQuestStarted: boolean
activeQuest: Quest | null


}





function TodayQuestCard(props: TodayQuestCardProps) {

function handleClick() {
  props.onOpenQuestLogButtonClick()

}


function handlePauseClick(){  // wenn Pause im QuestCard gedrückt wird = timer STOP
  props.onPauseButtonClick()
}

function handleResumeClick(){  // wenn Resume im QuestCard gedrückt wird = timer CONTINUE
  props.onResumeButtonClick()
}

function handleChooseNextQuestButtonClick(){ // wenn CHOOSE NEXT QUEST gedrückt wird.
  props.onChooseNextQuestButtonClick()
}




  return (
   <>
  
  
  <div
   className={"TodayQuestCard" +
     (props.status === "default" 
      ? " TodaysQuestCardDefault" : "") 
      + (props.status === "active"
        ? " TodaysQuestCardActive" : "")
        + (props.status === "completed"
          ? " TodaysQuestCardCompleted" : "")
     }
   
   > {props.status === "default" ?   // Wenn die TodayQuestCard gleich Default ist wird folgendes angezeigt:
    <>

    <img
  src={adventureQuestEmpty}
  className="AdventureQuestEmptyBackground"
  alt=""
/>

    <div className="CardDefault">

    <div className="todayQuestCardHeader">
      <h2>Quest</h2>
</div>

  <div className="quest-content">

 <div className="QuestPanel">
    <p>No active Quest ...</p>
</div>

<div className="OpenQuestLog">
    <button className="openQuestLogButton" onClick={handleClick}>
      Open QuestLog
    </button>
    </div>
  </div>

</div>

  <div className="quest-decoration">
    {/* später SVG / Blumen / Illustration */}
  </div>
  </>


: props.status ==="active"  // Wenn die TodaysQuestCard gleich Active ist wird folgendes angezeigt.
  ?
  <>
 <img
  src={adventureQuestActivePause}
  className="adventureQuestActivePauseBackground"
  alt=""
/>
<div className="CardActive">

    <div className="todayQuestCardHeader">
      
</div>

  <div className="quest-content-active">

<div className="HeaderQuestCard">
<div className="Daily-WeeklyQuest">
  <p>{props.activeQuest?.questType} Quest</p>
</div>
 <div className="QuestName">
    <p>{props.activeQuest?.title}</p>
 </div>
</div>


<div className="QuestInfosPartOne">
<p>{props.activeQuest?.description}</p>
</div>

<div className="QuestInfos">
<div className="QuestInfosPartTwo"> 
  <p>{props.activeQuest?.difficulty}</p>
 <p>{props.activeQuest?.duration} min </p>
 <p>missing...</p>
</div> 

<div className="QuestInfosPartTwoSlots">
<p>difficulty</p>
<p>duration</p>
<p>rewards</p>
</div>
</div>

<div className="activeQuestCardButtons">
  <button className="PauseButton" onClick={handlePauseClick}>pause</button>
  <button className="ResumeButton"onClick={handleResumeClick}>
    {props.hasQuestStarted ? "resume" : "start"}
    </button>
</div>
    
  </div>

  <div className="quest-decoration">
    {/* später SVG / Blumen / Illustration */}
  </div>
  </div>
   </>


  : props.status === "completed"  // wenn TodaysQuestCard gleich completed ist wird folgendes angezeigt.
    ?
    <>

     <img
  src={adventureQuestCompleted}
  className="adventureQuestCompletedBackground"
  alt=""
/>

<div className="CardCompleted">

 <div className="todayQuestCardHeader">
</div>
  <div className="quest-content-complete">

 <div className="HeaderCompleteDailyWeekly">
  <p>{props.activeQuest?.questType} Quest</p>
   <div className="UnderLine"></div>
 </div>

<div className="QuestNamePlusComplete">

    <div className="QuestNameComplete">
      <p>{props.activeQuest?.title}</p>
 </div>
<div className="CompleteText">
  <p>complete</p>
</div>
      
    </div>

 <div className="TodayRewardsSectionParent">
    <div className="TodayRewardsSection">
         <div className="TodayRewardSectionSlot"></div>
         <div className="TodayRewardSectionSlot"></div>
         <div className="TodayRewardSectionSlot"></div>
    </div>
   </div>

   <div className="ContinueQuestsButton">
    <button className="ChooseNextQuestButton" onClick={handleChooseNextQuestButtonClick}>
    NEXT QUEST
    </button>
    </div>
  </div>
  
  <div className="quest-decoration">
    {/* später SVG / Blumen / Illustration */}
  </div>
</div>

   </>
   
: null
  } 
   

   
    
  </div>





</>
)
}













export default TodayQuestCard