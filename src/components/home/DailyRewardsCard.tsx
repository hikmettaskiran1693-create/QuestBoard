import "./DailyRewardsCard.css"

type DailyRewardsCardProps = {
onDailyRewardsButtonClick: () => void
 coins: number
  gems: number
  dailyRewardCollected: boolean
}

function DailyRewardsCard(props: DailyRewardsCardProps) {
function handleClick() {
props.onDailyRewardsButtonClick()
}

return (
<>



<div className="DailyRewardsContainer">
<div className="DailyRewardsCard">
  {/*   Anzeige von Coins, Gems und Ob Collected Unten in der DailyRewardsCard!
<p>Coins: {props.coins}</p>
<p>Gems: {props.gems}</p>
<p>Collected: {props.dailyRewardCollected ? "Yes" : "No"}</p>
*/}

<div className="DailyRewardstitle">
<h3>Daily Rewards</h3>
</div>
    </div>

    <div className="ClaimButton">
<button className="DailyRewardsButton" onClick={handleClick}>
      claim
    </button>
</div>
</div>




</>
) 
}
export default DailyRewardsCard