import "./StartPage.css"


type StartPageProps = {
onStartYourGameButtonClick:() => void
}

function StartPage(props: StartPageProps){


    return (
        <>
        
<div className="StartPageParent">

 <div className="StartPage_WaterDrop">
   <div className="WaterDropShape">

   </div>
        </div>


        <div className="StartPage_Title">
            <p>QuestBoard</p>
        </div>

        <div className="StartYourJourneyButton">
            <button className="StartTheGameButton" onClick={props.onStartYourGameButtonClick}>Start your Journey, Traveller</button>
        </div>

</div>



        
        
        
        
        
        </>
    )
}

export default StartPage