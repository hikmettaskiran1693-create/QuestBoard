import "./QuestCard.css"
import type { Quest } from "../../types/Quest"
import questEasyButton from "../../assets/questLogPageAssets/questEasyButton.svg"
import questMediumButton from "../../assets/questLogPageAssets/questMediumButton.svg"
import questHardButton from "../../assets/questLogPageAssets/questHardButton.svg"
import questEditButton from "../../assets/questLogPageAssets/questEditButton.svg"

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
<button className="EditButton" onClick={handleEditClick}>
   <img
    className="questEditButton"
    src={questEditButton}
    alt=""
  /> </button>

<button className="DeleteButton" onClick={handleDeleteClick}>X</button>
</div>

</div>



<div className="difficultyButtons">
 <span className={"EasyButton" +
(props.quest.difficulty === "easy"
   ? " EasyButtonActive" :
   ""
)
 }
 
 >
   <img
    className="questEasyButton"
    src={questEasyButton}
    alt=""
  />
   <span className="difficultyButtonText">Easy</span>
   
   </span>



  <span className={"MediumButton" +
(props.quest.difficulty === "medium"
   ? " MediumButtonActive" :
   ""
)
 }
  
  >
      <img
    className="questMediumButton"
    src={questMediumButton}
    alt=""
  />
   <span className="difficultyButtonText">Medium</span>
   
   </span>




   <span className={"HardButton" +
(props.quest.difficulty === "hard"
   ? " HardButtonActive" :
   ""
)
 }
   
   >
            <img
    className="questHardButton"
    src={questHardButton}
    alt=""
  />
      <span className="difficultyButtonText">Hard</span>
      </span>
</div>






</div>



</>
)
}


export default QuestCard