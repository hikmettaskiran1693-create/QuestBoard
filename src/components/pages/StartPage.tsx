import "./StartPage.css"


type StartPageProps = {
onStartYourGameButtonClick:() => void
}

function StartPage(props: StartPageProps){


    return (
        <>
        
<div className="StartPageParent">

 <div className="StartPage_WaterDrop">
    <div className="WaterDropGlow">
    </div>
   <div className="WaterDropShape">
   </div>
        </div>

       <div className="ImpactArea">
    <div className="RippleEffect RippleOne"></div>
    <div className="RippleEffect RippleTwo"></div>
    <div className="RippleEffect RippleThree"></div>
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