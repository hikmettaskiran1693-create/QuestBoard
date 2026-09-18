import "./FocusTimer.css"
import adventureTimer from "../../assets/adventurePageAssets/adventureTimer.svg"


type FocusTimerProps = {
  isRunning: boolean
  time: number
 



}


function FocusTimer(props: FocusTimerProps) {

const minutes= Math.floor(props.time / 60)
const seconds= (props.time % 60)
const formattedMinutes = minutes.toString().padStart(2, "0")
const formattedSeconds = seconds.toString().padStart(2, "0")





  return (
  <>

  <div className="Timer-TextParent">

 <div className="FocusTimerHead">
     <h2>- Focus Timer -</h2>
  </div>

  <div className="FocusTimerCircle"> 

  <img
    src={adventureTimer}
    className="AdventureTimerBackground"
    alt=""
  />


   <div className="timer-content">
    <p>{formattedMinutes}:{formattedSeconds}</p>
   </div>
    </div>
  
  <div className="timer-decoration">
    {/* später SVG / Blumen / Illustration */}
  </div>
 
  
  </div>
  
  
  
  
  
  
</>
  )
}






export default FocusTimer