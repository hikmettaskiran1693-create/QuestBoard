import "./QuestEmptyState.css"



type QuestEmptyStateProps = {
onAddQuestClick: () => void
title: string
description: string
buttonText:string
}



function QuestEmptyState(props: QuestEmptyStateProps) {





function handleAddQuestClick() {
    props.onAddQuestClick()

}




return (
<>




<div className="EmptyStateMessage">

<div className="questEmptyStateHeader">ICON</div>

<div className="middleMessage">
<div className="MiddlePartMessage"><p>{props.title}</p></div>
<div className="BottomPartMessage"><p>{props.description}</p></div>
</div>

<div className="FooterAddQuestButton">
    <button className="NewAdventureButton" onClick={handleAddQuestClick} >{props.buttonText}</button>
</div>






</div>


</>
)

}

export default QuestEmptyState