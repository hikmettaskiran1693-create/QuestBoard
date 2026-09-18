import "./ProfileOverview.css"
import { shopItems } from "../../data/shopItems"
import ProfileLeafLeft from "../../assets/homePageAssets/ProfileLeafLeft.svg"
import ProfileLeafRight from "../../assets/homePageAssets/ProfileLeafRight.svg"
import ProfileStarLeft from "../../assets/homePageAssets/ProfileStarLeft.svg"
import ProfileStarMiddle from "../../assets/homePageAssets/ProfileStarMiddle.svg"
import ProfileStarRight from "../../assets/homePageAssets/ProfileStarRight.svg"

type ProfileOverviewProps = {
   avatar: string
   greetingText: string
   greetingName: string
   title: string
   bio: string
   currentLevel: number
   remainingXP: number
   XPNeededToLevelUP: number
   profileBio: string
   equippedTitle: string
   equippedBanner: string
   equippedAvatar : string
    
}


function ProfileOverview(props: ProfileOverviewProps) {

    // Richtiges Avatar finden
    const profileAvatar = shopItems.find((shopItem) =>
  shopItem.id === props.equippedAvatar
)

// Richtigen Title finden
const profileTitle = shopItems.find((shopItem) =>
  shopItem.id === props.equippedTitle
)

// Richtigen Banner finden
const profileBanner = shopItems.find((shopItem) =>
  shopItem.id === props.equippedBanner
)

const progressPercent = props.remainingXP / props.XPNeededToLevelUP *100



    return (
        <>
        <div className="Avatar">

          <div className="ProfileStarContainer">

            <img
            src={ProfileStarLeft}
            className="ProfileStarLeft"
            alt=""
            />

            <img
            src={ProfileStarMiddle}
            className="ProfileStarMiddle"
            alt=""
            />

            <img
            src={ProfileStarRight}
            className="ProfileStarRight"
            alt=""
            />



          </div>



<div className="ProfileLeafContainer">
           <img
        src={ProfileLeafLeft}
        className="ProfileLeafLeft"
        alt=""
    />

     <img
        src={ProfileLeafRight}
        className="ProfileLeafRight"
        alt=""
    />
</div>


          <div className='AvatarInner'></div>
        </div>
         
         <div className="ProfileOverviewRightSide">

         <div className="PlayerInfo">

            <div className="PlayerInfoTopPart">
            <div className="greeting">
            <p className='greetingText'>{props.greetingText}</p>
            <p className='greetingName'>{props.greetingName}</p>
            </div>

             <div className="title">
            <p className="player-title">{profileTitle?.name}</p>
            </div>
            </div>

            <div className="PlayerInfoBottomPart">
             <div className="bio">
              <p className="player-bio">{props.profileBio}</p>
          </div>
          </div>
        </div>



        <div className="levelSelection">



{ props.currentLevel === 50 ? 
<>
  <div className="level"><p>Level: {props.currentLevel} </p>
            </div>


<div className="progressBar maxProgressBar">
            <div
             className ="innerProgressBar maxInnerProgressBar"
               style={{ width: "100%" }}            // damit wir die progessBar sehen plus diese Soll bei 50 Voll sein
              > MAX
              </div>
            </div>

</>
:
<>

            <div className="level">
            <p>Level: {props.currentLevel} </p>
            </div>

             <div className="progressBar">
            <div
             className ="innerProgressBar"
               style={{ width: `${progressPercent}%` }}             // damit wir die progessBar sehen können und sich füllen kann
              > </div>
            </div>

             <div className="xp">
            <p>{props.remainingXP}/{props.XPNeededToLevelUP} XP</p>

            </div>

</>
}
          
        </div>
</div>
</>
    )


}
export default ProfileOverview