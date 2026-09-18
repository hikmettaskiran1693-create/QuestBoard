import "./QuestCard.css"
import type { Quest } from "../../types/Quest"




type QuestCardProps = {
 onQuestClick: (quest: Quest) => void
 onEditClick: (quest: Quest) => void
 onDeleteClick : (quest : Quest)  => void
    quest: Quest

}



function QuestCard(props: QuestCardProps) {

function handleClick() {
props.onQuestClick(props.quest)

}

function handleEditClick(event : React.MouseEvent<HTMLButtonElement>){  // stoppt, dass beim Edit-Klick die QuestCard mitgeklickt wird.
event.stopPropagation()
   props.onEditClick(props.quest)


}

function handleDeleteClick(event : React.MouseEvent<HTMLButtonElement>){ // stoppt, dass beim Delete-Klick andere "Buttons" mitgeklickt werden.
   event.stopPropagation()
   props.onDeleteClick(props.quest)
}



return (
<>






<div className="daily-Weekly-QuestCard" onClick={handleClick}>

<div className="QuestCardHeader">
<p className="headerTitle">{props.quest.title}</p>

<div className="headerButtonsRight">
<button className="EditButton" onClick={handleEditClick}>Edit</button>
<button className="DeleteButton" onClick={handleDeleteClick}>Del</button>
</div>

</div>



<div className="difficultyButtons">
 <span className={"EasyButton" +
(props.quest.difficulty === "easy"
   ? " EasyButtonActive" :
   ""
)
 }
 
 
 
 >Easy</span>



  <span className={"MediumButton" +
(props.quest.difficulty === "medium"
   ? " MediumButtonActive" :
   ""
)
 }
  
  
  >Medium</span>




   <span className={"HardButton" +
(props.quest.difficulty === "hard"
   ? " HardButtonActive" :
   ""
)
 }
   
   
   >Hard</span>
</div>






</div>



</>
)
}


export default QuestCard