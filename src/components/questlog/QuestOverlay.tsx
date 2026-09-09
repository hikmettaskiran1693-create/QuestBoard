import { useState} from 'react'
import "./QuestOverlay.css"
import type { QuestDraft } from "../../types/QuestDraft"
import type { Quest } from "../../types/Quest"
import type { QuestType } from '../../types/QuestType'

type QuestOverlayProps = {

initialQuest: Quest | null
initialQuestType: QuestType
onSave: (questDraft: QuestDraft) => void
onCancel: () => void
errorMessage: string | null
dailyQuestExists: boolean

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


return (

<>
<div className="overlayBackdrop">

<div className="questLogOverlay">

<div className="header">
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

<div className="errorMessagePop">
  {props.errorMessage ? <p>{props.errorMessage}</p> : null}

</div>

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
  <div className="XP"></div>
  <div className="gems"></div>
  <div className="coins"></div>
</div>
</div>

</div>

<div className="footerButtons">

<div className="Cancel-Button">
    <button onClick={props.onCancel}>cancel</button>
</div>

<div className="Save-Button">
    <button onClick={handleSave}>save</button>
</div>



</div>


</div>
</div>
</>


)
}


export default QuestOverlay