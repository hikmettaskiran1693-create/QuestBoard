import { useState} from 'react'
import "./TodaysSessionOverlay.css"


type TodaysSessionOverlayProps = {
onContinue: ( sessionDuration : number) => void
onBack: () => void






}


function TodaysSessionOverlay(props: TodaysSessionOverlayProps){


const [selectedSessionDuration, setSelectedSessionDuration] = useState< number | null>(null)
const [errorMessage, setErrorMessage] = useState<string | null>(null)


function handleContinue() {
     if(selectedSessionDuration === null) {
        setErrorMessage("pick a duration for todays Session, Traveller!")
        return
    } 
    props.onContinue(selectedSessionDuration)
    }



return (
<>

<div className="TodaysOverlayBackdrop">

<div className="TodaysAdventureSessionOverlay">

<div className="todaySessionHeader">
    <p>Choose Todays Session duration</p>
    <div className="todaySessionHeaderLine"></div>
</div>

<div className="MiddlePartParent">
<div className="middlePartHeader">
</div>

<div className="middlePart-DurationButtons">

{
[15,30,45,60].map ((sessionDuration) =>
<button className={"todaysSessionDurationTimes" + 
( selectedSessionDuration === sessionDuration 
    ? " todaysSessionDurationTimesActive" 
    : "")} 

onClick={() => 
setSelectedSessionDuration(sessionDuration

)}
key={sessionDuration}

>{sessionDuration}</button>
)
}

</div>
</div>

<div className='footerTodaysSession'>
<button className='BackSessionButton'onClick={props.onBack}>back</button>

<button className='ContinueSessionButton'onClick={(handleContinue)} >continue</button>

 

</div>



 </div>
  </div>

</>
)
}

export default TodaysSessionOverlay