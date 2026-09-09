import "./QuestAddButton.css"



type QuestAddButtonProps = {
onAddQuestClick: () => void
}


function QuestAddButton(props: QuestAddButtonProps){

    function handleAddQuestClick() {
    props.onAddQuestClick()

}
return (

<div className="AddQuestButton">
    <button onClick={handleAddQuestClick} >+</button>
</div>



)

}





export default QuestAddButton