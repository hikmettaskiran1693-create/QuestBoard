import { useState} from 'react'
import QuestCard from "../questlog/QuestCard"
import QuestDescriptionCard from "../questlog/QuestDescriptionCard"
import "./QuestLog.css"
import type { Quest } from "../../types/Quest"
import QuestOverlay from '../questlog/QuestOverlay'
import type { QuestDraft } from '../../types/QuestDraft'
import QuestEmptyState from "../questlog/QuestEmptyState"
import type { QuestType } from '../../types/QuestType'
import QuestAddButton from '../questlog/QuestAddButton'

import questDailyQuestICON from "../../assets/questLogPageAssets/questDailyQuestICON.svg"
import questWeeklyQuestICON from "../../assets/questLogPageAssets/questWeeklyQuestICON.svg"

type QuestLogProps = {
onReadyClick: (quest: Quest) => void
quests: Quest[]  
setQuests: (newQuests : Quest[]) => void  
onQuestDeleteClick: (quest: Quest) => void
currentLevel: number
}



function QuestLogPage(props: QuestLogProps) {
    
   
const [selectedQuest, setSelectedQuest] = useState<Quest | null>(null)
const [isOverlayOpen, setIsOverlayOpen] =useState(false)
const [editingQuest, setEditingQuest] = useState<Quest | null>(null)
const [selectedQuestType, setSelectedQuestType]=useState<QuestType>("daily")
const [errorMessage, setErrorMessage] = useState<string | null>(null)


function questDraftToQuest(questDraft: QuestDraft): Quest {  // QuestSaven

    const actualDay = new Date() // Datum von dem "heutigen Tag" für Daily Quest

  const todaysDay = new Date().getDay() // Datum für die Weekly Quest plus die Berechnung zum letzten Montag vom jeweiligen Tag aus.
  const todayDate = new Date()


  const daysSinceMonday =
    todaysDay === 0 ? 6 : todaysDay - 1

    todayDate.setDate(todayDate.getDate() - daysSinceMonday)
    const weekStartDate = todayDate.toDateString()
    const dailyQuestDate =actualDay.toDateString() // macht daraus einen Datum String: "Mo Aug 19 2026"

return {
  
...questDraft,
...(
  questDraft.questType === "weekly"
  ? { weeklyProgressDays: 0, weekStartDate:weekStartDate  } // wenn Quest gleich Weekly das ist der Progress bei Null
  : {} // falls es nicht eine weeklyQuest ist ist der Progress Leer, weil dort keins Benötigt wird.
  
),   ...(
questDraft.questType === "daily" 
? {dailyQuestDate:dailyQuestDate}       // Wenn Quest gleich Daily ist
  : {} 



),
    id: crypto.randomUUID()

}
}


function handleSave(questDraft : QuestDraft){  // Quests Saven, Editieren, Limit, FehlerMeldungen

  if (
  questDraft.title.trim() === "" ||
  questDraft.description.trim() === ""
) {
  setErrorMessage("Title and description are required.")

  setTimeout(() => {
  setErrorMessage(null)
}, 2000)
  return
}

if(
questDraft.questType === "weekly" &&
questDraft.weeklyTargetDays === undefined
) {
setErrorMessage("How many days will you dedicate to this quest, Traveller? Choose wisely!")

setTimeout(() => {
  setErrorMessage(null)
}, 2000)
return
}


  const existingDailyQuest = props.quests.find( // Functions-Part um zu gucken ob es schon eine Daily gibt, wenn ja und trotzdem noch eine Erstellt wird = FEHLERMELDUNG!
    (quest)  =>
      quest.questType === "daily" && 
    quest.id !== editingQuest?.id)
  
  if(questDraft.questType === "daily" &&
     existingDailyQuest) {
      setErrorMessage("!There can only be one Daily Adventure.")

      setTimeout(() => {
  setErrorMessage(null)
}, 2000)
     return 
    
    }

    if ( questDraft.questType === "weekly" &&  // Es darf niemals mehr als 3 Weekly-Quests geben (ver.1.0!)
  weeklyQuests.length >= 3 &&
  editingQuest === null) {
    setErrorMessage("!There can only be three Weekly Adventures")

    setTimeout(() => {
  setErrorMessage(null)
}, 2000)
 return
 }


  if(editingQuest === null) {   // edit-Part
 const newQuest =  questDraftToQuest(questDraft)
props.setQuests([...props.quests, newQuest])

} else {
  
 const updatedQuest = {
  ...editingQuest,
  ...questDraft,
  id: editingQuest.id
 }
 if(
  selectedQuest !==null &&
   selectedQuest.id === updatedQuest.id){ 
    setSelectedQuest(updatedQuest)
   }
 props.setQuests(
 props.quests.map((quest) => quest.id === editingQuest.id ? updatedQuest : quest)
 )
 
}
 setIsOverlayOpen(false)
 setEditingQuest(null)
 setErrorMessage(null)

 
}


function handleDelete(questToDelete : Quest){   // Quests-Löschen
   props.onQuestDeleteClick(questToDelete)
  if (selectedQuest !== null && selectedQuest.id === questToDelete.id) {
  setSelectedQuest(null)
}
props.setQuests(
props.quests.filter((quest)=> quest.id !== questToDelete.id)
)
}

function handleReadyClick(){
  if(selectedQuest !== null)
    props.onReadyClick(selectedQuest)
}


function handleAddQuestClick(questType: QuestType) {
setEditingQuest(null)
setSelectedQuestType(questType)
setIsOverlayOpen(true)
setErrorMessage(null)

}

const dailyQuest = props.quests.find(( quest ) => quest.questType === "daily" )
const weeklyQuests = props.quests.filter(( quest ) => quest.questType === "weekly" )




return (
    <>


   
{isOverlayOpen ? <QuestOverlay
dailyQuestExists={dailyQuest !== undefined} // dailyQuest ist nicht undefined. Daily Vorhanden = True, keine daily vorhanden = false
currentLevel={props.currentLevel}
errorMessage={errorMessage}
initialQuest={editingQuest}
initialQuestType={selectedQuestType}
onCancel={() => {
  setIsOverlayOpen(false)
  setErrorMessage(null)
} 
 }
onSave={handleSave}
/> : null}


<div className="QuestLogLayout">
  <div className="QuestListColumn">

<div className="DailyQuestSection">
 <div className="dailyQuestTitle">
    <div className="questTitleIconSlot">
  <img
    className="dailyQuestTitleIcon"
    src={questDailyQuestICON}
    alt=""
  />
</div>
    <p>Daily Quest</p>
</div>

{dailyQuest ? <QuestCard
onDeleteClick={handleDelete}
quest={dailyQuest}
onQuestClick={(quest) => setSelectedQuest(quest)}
onEditClick={(quest) => { 
setEditingQuest(quest)
setIsOverlayOpen(true)
}

} /> : <QuestEmptyState 
title="no Daily Adventure Yet."
description="Create your first daily adventure."
buttonText="+ New Adventure"
onAddQuestClick={() => handleAddQuestClick("daily")}


/>}



</div>


<div className="WeeklyQuestSection">

  <div className="WeeklyQuestTitleSection">
<div className="WeeklyQuestsTitle">
  
 <div className="weeklyQuestTitleLeft">

  <div className="questTitleIconSlot">
     <img
      className="weeklyQuestTitleIcon"
      src={questWeeklyQuestICON}
      alt=""
    />
</div>

    <p>Quests</p>
  </div>
    <QuestAddButton onAddQuestClick={() => handleAddQuestClick("weekly")} 
  />
</div>
</div>

{
weeklyQuests.length === 0 
?  <QuestEmptyState 
title="no Weekly Adventure Yet."
description="Create your first weekly adventure."
buttonText="+ New Adventure"
onAddQuestClick={() => handleAddQuestClick("weekly")}


/> : weeklyQuests.map((quest)=> ( 
<QuestCard 
onDeleteClick={handleDelete}
 key={quest.id}
      quest={quest}
      onQuestClick={(quest) => setSelectedQuest(quest)}
      onEditClick={(quest) => {
        setEditingQuest(quest)
        setIsOverlayOpen(true)
      }
    }
/>
))
}





  </div>
</div>

<div className="QuestDescriptionPanelColumn">




<QuestDescriptionCard 
selectedQuest={selectedQuest}
onReadyClick={handleReadyClick}
currentLevel={props.currentLevel}
/>
</div>


</div>

</>
)

}


export default QuestLogPage