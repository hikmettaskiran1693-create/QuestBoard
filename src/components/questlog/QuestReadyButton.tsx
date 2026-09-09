import "./QuestReadyButton.css"



type QuestReadyButtonProps = {
onReadyClick: () => void 


}




function QuestReadyButton(props: QuestReadyButtonProps) {

function handleReadyClick(){
    props.onReadyClick()
}



return(
<>


<button className="readyButton" onClick={handleReadyClick} >ready?</button>





</>
)

}

export default QuestReadyButton