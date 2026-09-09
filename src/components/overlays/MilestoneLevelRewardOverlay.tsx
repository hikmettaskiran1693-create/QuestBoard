import "./MilestoneLevelRewardOverlay.css"



type MilestoneLevelRewardOverlayProps = { 
onClaimLevelMilestoneRewardClick: (milestone: number) => void
milestone: number
coins: number
gems: number


}



function MilestoneLevelRewardOverlay(props: MilestoneLevelRewardOverlayProps) {
function handleClick() {
props.onClaimLevelMilestoneRewardClick(props.milestone)
}



return (
<>


<div className="MileStoneLevelRewardBackdrop">


<div className="MileStoneLevelRewardOverlay">


<div className="MileStoneLevelParent">


<div className="MilestoneLevelMessage">
    <p>Congrats for reaching level {props.milestone}</p>
</div>





<button className="ClaimLevelMilestoneButton" onClick={handleClick}>
    CLAIM
    </button>


</div>


</div>

</div>

</>
)}

export default MilestoneLevelRewardOverlay