import "./MilestoneStreakRewardOverlay.css"


type MilestoneStreakRewardOverlayProps = {
onClaimMilestoneRewardClick: (milestone: number) => void
milestone: number
coins: number
gems: number
xp: number

}


function MilestoneStreakRewardOverlay(props: MilestoneStreakRewardOverlayProps) {
function handleClick() {
props.onClaimMilestoneRewardClick(props.milestone)
}

return (
<>
<div className="MileStoneRewardBackdrop">

<div className="MileStoneStreakDays">* {props.milestone} Days *</div>

<div className="MileStoneRewardOverlay">

    <div className="ParentOfMilestoneContent">
<div className="MilestoneRewardMessage">
<p>Congrats!!!</p>
<p>hard work pays off</p>
</div>

<div className="MileStoneRewardsSlot">
    <p className="MileStoneRewardCoins">{props.coins}COINS</p>
    <p className="MileStoneRewardGems">{props.gems}GEMS</p>
    <p className="MileStoneRewardXP">{props.xp}XP</p>
</div>


<button className="claimMilestoneRewardButton" onClick={handleClick}>
CLAIM
</button>

</div>

</div>
</div>
</>
) 



}
export default MilestoneStreakRewardOverlay
