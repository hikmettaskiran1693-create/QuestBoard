import "./FriendsOverlay.css"



type FriendsOverlayProps = {
onFriendsXButtonClick: () => void  // Friends schließen mit "X"
}


function FriendsOverlay(props: FriendsOverlayProps){

return (
<>
<div className="FriendsOverlay_Backdrop">

<div className="FriendsOverlay_Overlay">


<div className="FriendsOverlayParent">

    <div className="FriendsOverlay_Message">
    <p>Coming Soon...</p>
</div>

<div className="FriendsOverlayCloseX">   
    <button className="FriendsOverlayXButton" onClick={props.onFriendsXButtonClick}>X</button>
</div>




</div>
</div>
</div>


</>
)

}


export default FriendsOverlay