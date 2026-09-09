import "./DailyMotivationCard.css"

type DailyMotivationCardProps = {
dailyMotivation: string





}

function DailyMotivationCard(props: DailyMotivationCardProps) {
  return <div className="DailyMotivationMessage">
   <p>{props.dailyMotivation}</p>
 

  </div>
}


export default DailyMotivationCard