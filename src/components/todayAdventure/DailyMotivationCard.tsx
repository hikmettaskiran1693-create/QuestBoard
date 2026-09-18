import "./DailyMotivationCard.css"
import adventureDailyMotivation from "../../assets/adventurePageAssets/adventureDailyMotivation.svg"

type DailyMotivationCardProps = {
dailyMotivation: string





}

function DailyMotivationCard(props: DailyMotivationCardProps) {
  return <div className="DailyMotivationMessage">
<img
  src={adventureDailyMotivation}
  className="adventureDailyMotivation"
  alt=""
/>
   <p>{props.dailyMotivation}</p>
 

  </div>
}


export default DailyMotivationCard

