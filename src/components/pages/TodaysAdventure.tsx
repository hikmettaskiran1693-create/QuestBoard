import "./TodaysAdventure.css"
import TodaysAdventureOverview from "../todayAdventure/TodaysAdventureOverview"
import TodaysQuestCard from "../todayAdventure/TodayQuestCard"
import FocusTimer from "../todayAdventure/FocusTimer"
import DailyMotivationCard from "../todayAdventure/DailyMotivationCard"
import type { Quest } from "../../types/Quest"
import TodaysSessionOverlay from "../todayAdventure/TodaysSessionOverlay"

type TodaysAdventureProps = {
  onOpenQuestLogButtonClick: () => void
  onPauseButtonClick: () => void
  onResumeButtonClick: () => void
  isRunning: boolean
  time: number
  activeQuest: Quest | null
  hasQuestStarted: boolean
  onChooseNextQuestButtonClick: () => void
  isTodaysSessionOverlayOpen:boolean
  onSessionContinue: (sessionDuration : number) => void
  onSessionBack:()=> void

}

function TodaysAdventurePage(props: TodaysAdventureProps) {

    const status = // Um den Status automatisch zu changen. 
  props.activeQuest === null
    ? "default"
    : props.time > 0
      ? "active"
      : "completed"
 




return (
    <>

{props.isTodaysSessionOverlayOpen ? <TodaysSessionOverlay 
onContinue={props.onSessionContinue}
onBack={props.onSessionBack}

/> : null}

  






    <div className="TodaysAdventurePage">


<div className="headerTodayOverview">
      <div className="TodayOverview">
     <TodaysAdventureOverview 
     pageName="Today's Adventure"
     description="Choose a quest and begin your Jourrney, Traveller."
     />
</div>
</div>

<div className="MiddleTodayQuestCard-Timer">
<div className="TodayQuestCardOverview">
     <TodaysQuestCard
      activeQuest={props.activeQuest}
      onOpenQuestLogButtonClick={props.onOpenQuestLogButtonClick}
     // status={props.activeQuest === null ? "default" : "active"} // Keine aktive Quest = Default, Aktive Quest = active 
      onPauseButtonClick={props.onPauseButtonClick}  
      onResumeButtonClick={props.onResumeButtonClick}
      onChooseNextQuestButtonClick={props.onChooseNextQuestButtonClick}
      hasQuestStarted={props.hasQuestStarted}
      status={status}
     />
     </div>


     <div className="FocusTimerOverivew">
     <FocusTimer  
     isRunning={props.isRunning}
      time={props.time}
     />
     </div>
</div>

<div className="footerDailyMotivation">
<div className="DailyMotivationOverview"> 
     <DailyMotivationCard 
      dailyMotivation="Discipline today, freedom tomorrow."
     />
</div>
</div>



</div>


</>
)

}


export default TodaysAdventurePage


