import { useState} from 'react'
import "./QuestOverlay.css"
import type { QuestDraft } from "../../types/QuestDraft"
import type { Quest } from "../../types/Quest"
import type { QuestType } from '../../types/QuestType'
import { calculateRewardsFromQuest } from "../../utils/calculateQuestRewards"

import questXpRewardsIcon from "../../assets/questLogPageAssets/questXpRewardsIcon.svg"
import questGemsRewardIcon from "../../assets/questLogPageAssets/questGemsRewardIcon.svg"
import questCoinsRewardIcon from "../../assets/questLogPageAssets/questCoinsRewardIcon.svg"
import questCoinsRewardFill from "../../assets/questLogPageAssets/questCoinsRewardFill.svg"

import overlayCancelButton from "../../assets/questLogPageAssets/overlayCancelButton.svg"
import overlayIcon from "../../assets/questLogPageAssets/overlayIcon.svg"
import overlaySaveButton from "../../assets/questLogPageAssets/overlaySaveButton.svg"

type QuestOverlayProps = {

initialQuest: Quest | null
initialQuestType: QuestType
onSave: (questDraft: QuestDraft) => void
onCancel: () => void
errorMessage: string | null
dailyQuestExists: boolean
currentLevel:number
}

function questToDraft(quest: Quest | null,
   questType: QuestType ): QuestDraft {

if(quest === null) {

    return{
title:"",
location:"",
description:"",
difficulty:"easy",
duration:30,
questType: questType,


} 

} else {

    return {
       title: quest.title,
       location: quest.location,
       description: quest.description,
       duration: quest.duration,
       difficulty: quest.difficulty,
       questType: quest.questType,
       weeklyTargetDays: quest.weeklyTargetDays
    }

}

}

function QuestOverlay (props: QuestOverlayProps){

    const [questDraft, setQuestDraft] = useState(questToDraft(props.initialQuest, props.initialQuestType))



function handleSave() {
    props.onSave(questDraft)

}

const todaysDay = new Date().getDay()  // den heutigen WochenTag kriegen
const remainingDaysOfWeek = todaysDay=== 0 ? 1 : 8 - todaysDay // Berechnung der verfügbaren Rest WochenTage für die Quest


const previewRewards = calculateRewardsFromQuest(
  questDraft,
  props.currentLevel
)


return (

<>
<div className="overlayBackdrop">

<div className="questLogOverlay">

<div className="overlayHeader">

  <img
    className="overlayIcon"
    src={overlayIcon}
    alt=""
  />

    <p>Create New Adventure</p>
    <div className="headerLine"></div>
</div>

<div className="middlePart">

<div className="middleLeftSide">
<div className="leftSide-Title">
    <h2>Quest Title</h2>
    
    <input 
    value={questDraft.title}
    placeholder="enter quest title..."
    onChange={(event)  =>
        setQuestDraft ({
         ...questDraft,
         title: event.target.value
         })
       }
     />


</div>

<div className="leftSide-Description">
    <h2>Description</h2>

<textarea
    value={questDraft.description}
    placeholder="describe your Adventure"
    onChange={(event) =>
        setQuestDraft ({
            ...questDraft,
            description: event.target.value
        })
    }
    />
</div>
</div>

<div className="middleRightSide">
<div className="rightSide">
    <h2>Difficulty</h2>
</div>
<div className="rightSide-Buttons">

 <button   
 className={"easyButton"+
  (questDraft.difficulty === "easy"
    ? " easyButtonActive" :
    "")}

 onClick={() =>
 setQuestDraft ({
    ...questDraft,
    difficulty: "easy"
  })
    }
 >easy</button>


 <button   
 className={"mediumButton"+
  (questDraft.difficulty === "medium"
    ? " mediumButtonActive" :
    "")}

 onClick={() =>
 setQuestDraft ({
    ...questDraft,
    difficulty: "medium"
  })
    }
 >medium</button>


 <button   
 className={"hardButton" +
  (questDraft.difficulty === "hard"
    ? " hardButtonActive" :
    "")}

 onClick={() =>   
 setQuestDraft ({
    ...questDraft,
    difficulty: "hard"
  })
    }
 >hard</button>

</div>


<div className="rightSideQuestType">
<h2>Quest Type</h2>
</div>

<div className="rightSideQuestButtonsParent">
 <div className="rightSideQuestButtons">

<button   
 className={"dailyButton" +    // dailyButton plus DailyButtonActive(nachdem der Button geklickt wurde für glow etc.!)
  (questDraft.questType === "daily" 
    ? " dailyButtonActive" :
     "")}

 onClick={() =>
 setQuestDraft ({
    ...questDraft,   
    questType: "daily"
  })
    }

    disabled={props.dailyQuestExists && 
      !(props.initialQuest !== null && props.initialQuest.questType === "daily") } // damit der Button deaktivert wird nachdem es schon eine DailyQuest gibt.
 >daily</button>


<button   
 className={"weeklyButton" + 
  (questDraft.questType === "weekly"
    ? " weeklyButtonActive" :
    "")}
 onClick={() =>
 setQuestDraft ({
    ...questDraft,
    questType: "weekly"
  })
    }
 >weekly</button>
</div>

{props.errorMessage ? (
  <div className="errorMessagePop">
    <p>{props.errorMessage}</p>
  </div>
) : null}

   </div>
 </div>
</div>


<div className="bottomSide">
   {/* DurationBlock  */}
   {/* wenn questType = Daily ist zeige den Duration Block an, falls nicht wir die Weekly UI angezeigt. */}
{questDraft.questType ==="daily" ? 
   <div className="bottomLeftSide">
   <div className="leftSide-timePart">
   <h3>Duration</h3>
</div>

 <div className="leftSide-timePart-Selection">
   
<button   
 className={"durationButton"+ 
  (questDraft.duration === 15
    ? " durationButtonActive" :
    "")}

 onClick={() =>
 setQuestDraft ({
    ...questDraft,
    duration: 15
  })
    }
 >15</button>

 <button   
 className={"durationButton" + 
  (questDraft.duration === 30
    ? " durationButtonActive" :
    "")}

 onClick={() =>
 setQuestDraft ({
    ...questDraft,
    duration: 30
  })
    }
 >30</button>

 <button   
 className={"durationButton" + 
  (questDraft.duration === 45
    ? " durationButtonActive" :
    "")}

 onClick={() =>
 setQuestDraft ({
    ...questDraft,
    duration: 45
  })
    }
 >45</button>

 <button   
 className={"durationButton" + 
  (questDraft.duration === 60
    ? " durationButtonActive" :
    "")}

 onClick={() =>
 setQuestDraft ({
    ...questDraft,
    duration: 60
  })
    }
 >60</button>


</div>
</div>
: 
<>
<div className='LeftSideParentWeeklyTargetDays'>

<div className='LeftSide-TargetDaysPart-Text'>
  <h3>Weekly Goal</h3>
</div>

<div className="LeftSide-TargetDaysPart-Selection">

  <div className='WeeklyTargetButtons'>
{
[1, 2, 3, 4, 5, 6, 7].map
((targetDays) =>
<button
className={"weeklyTargetButton" +
(questDraft.weeklyTargetDays === targetDays
  ? " weeklyTargetButtonActive" :
   "")}
disabled={targetDays > remainingDaysOfWeek}
onClick={() =>
  setQuestDraft({
  ...questDraft,
  weeklyTargetDays: targetDays
  
})}
 key={targetDays}
  
>{targetDays}</button>)
}
</div>
</div>
</div>
</>

} 



<div className="bottomRightSide">
 <div className="rightSide-Rewards">
   <h3>Rewards</h3>
</div>

 <div className="rightSide-Rewards-Slots">

  {/* XP */}
  <div className="XP">
    <img
      className="overlayXpRewardIcon"
      src={questXpRewardsIcon}
      alt=""
    />
    <p>{previewRewards.xp}</p>
  </div>


  {/* GEMS */}
  <div className="gems">
    <img
      className="overlayGemsRewardIcon"
      src={questGemsRewardIcon}
      alt=""
    />
    <p>{previewRewards.gems}</p>
  </div>


  {/* COINS */}
  <div className="coins">

    <div className="overlayCoinIconWrapper">
      <img
        className="overlayCoinsRewardIcon"
        src={questCoinsRewardIcon}
        alt=""
      />

      <img
        className="overlayCoinsRewardFill"
        src={questCoinsRewardFill}
        alt=""
      />
    </div>

    <p>{previewRewards.coins}</p>

  </div>

</div>
</div>

</div>

<div className="footerButtons">

<div className="Cancel-Button">
    <button onClick={props.onCancel}>
      
          <img
      className="overlayCancelButton"
      src={overlayCancelButton}
      alt=""
    />
      
      
      <span>cancel</span>
      </button>
</div>

<div className="Save-Button">
    <button onClick={handleSave}>
      
          <img
      className="overlaySaveButton"
      src={overlaySaveButton}
      alt=""
    />
    
      <span>save</span>
      </button>
</div>



</div>


</div>
</div>
</>


)
}


export default QuestOverlay