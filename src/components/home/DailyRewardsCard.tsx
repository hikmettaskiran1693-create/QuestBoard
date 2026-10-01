import "./DailyRewardsCard.css"
import DailyRewardBamboo from "../../assets/homePageAssets/DailyRewardBamboo.svg"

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
<div className="DailyRewardBambooContainer">

   <img
            src={DailyRewardBamboo}
            className="DailyRewardBamboo"
            alt=""
            />

</div>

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
</div>



</>
) 
}
export default DailyRewardsCard