import { useState, type Dispatch, type SetStateAction} from 'react'
import "./CharacterProfile.css"
import { shopItems } from "../../data/shopItems"

import characterProfileBackgroundFlower from "../../assets/characterPageAssets/characterProfileBackgroundFlower.svg"

import characterAchievementIcon from "../../assets/characterPageAssets/characterAchievementIcon.svg"
import characterInventoryIcon from "../../assets/characterPageAssets/characterInventoryIcon.svg"
import characterFriendsIcon from "../../assets/characterPageAssets/characterFriendsIcon.svg"
import characterShopIcon from "../../assets/characterPageAssets/characterShopIcon.svg"

type CharacterProfileProps = {
onShopButtonClick: () => void  // callback Prop, für die Verbindung zwischen Shop und CharacterProfile
onFriendsButtonClick : () => void
onAchievementsButtonClick: () => void
onInventoryButtonClick: () => void
onQuestHistoryButtonClick: () => void
onCharacterButtonClick : () => void
equippedAvatar : string
equippedTitle: string
equippedBanner: string
currentLevel: number
profileBio: string
setProfileBio:Dispatch<SetStateAction<string>>
}



function CharacterProfile (props: CharacterProfileProps){

     // Bio Bearbeiten: 
     const [isProfileBioEditing, setIsProfileBioEditing] = useState(false)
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
    return (
<>

<div className="CharacterProfileParent">

    <div className="Left_Side_CharacterProfile">

        <div className="Avatar_CharacterProfile">
         <img
  className="characterProfileBackgroundFlower"
  src={characterProfileBackgroundFlower}
  alt=""
/>


        </div>

    </div>

    <div className="Right_Side_CharacterProfile">
        <div className="Header_CharacterProfile">

            <div className="User_Name_CharacterProfile">
                 <p>{profileTitle?.name}</p>
            </div>
            <div className="User_Level_CharacterProfile">
                <p>LEVEL:{props.currentLevel}</p>
            </div>
    
        </div>

        <div className="MiddlePart_CharacterProfile">
            <div className="Bio_Part_CharacterProfile">
                <div className="Bio_Part_Text">
                     {
               isProfileBioEditing
               ? (
                <textarea className='profileBioTextArea'
                value={props.profileBio}   // Zeige den aktuellen Bio-State an
                onChange={(event)=> {     // Beim editieren ändere den BIO und speichere den neuen Text
                    props.setProfileBio(event.target.value)
                }}></textarea>
                 )
                : 
                 (
                    <p>{props.profileBio}</p>
                 )
                }
                </div>
                <div className="Bio_Part_EditSaveButton">
                    {isProfileBioEditing
                    ? 
                    (
                        <button className='BioPart_SaveButton'
                         onClick={()=> setIsProfileBioEditing(false)}>Save</button>
                    )
                    : 
                    (
                        <button className="BioPart_EditButton"
                         onClick={()=> setIsProfileBioEditing(true)}>Edit</button>

                    )

                    }
                    
                </div>
              

            </div>

            <div className="Slots_Part_CharacterProfile">

                <div className="Slots_Part_TOP">
                    <button className="Shop_Button_CharacterProfile" onClick={props.onShopButtonClick}>
                        <img
                        className="characterShopIcon"
                        src={characterShopIcon}
                        alt=""
                        />
                        <span>SHOP</span>
                        </button>
                    <button className="Friends_Button_CharacterProfile" onClick={props.onFriendsButtonClick}>
                        <img
                        className="characterFriendsIcon"
                        src={characterFriendsIcon}
                        alt=""
                        />
                        <span>FRIENDS</span>
                        </button>
                    <button className="Achievements_Button_CharacterProfile" onClick={props.onAchievementsButtonClick}>
                        <img
                        className="characterAchievementIcon"
                        src={characterAchievementIcon}
                        alt=""
                        />
                        <span>ACHIEVEMENT</span>
                        </button>
                </div>
                
                <div className="Slots_Part_Bottom">
                    <button className="Inventory_Button_CharacterProfile" onClick={props.onInventoryButtonClick}>
                        <img
                        className="characterInventoryIcon"
                        src={characterInventoryIcon}
                        alt=""
                        />
                        <span>INVENTORY</span>
                        </button>
                    <button className="QuestHistory_Button_CharacterProfile" onClick={props.onQuestHistoryButtonClick}>QUEST HISTORY</button>
                    <button className="Character_Button_CharacterProfile" onClick={props.onCharacterButtonClick}>CHARACTER</button>
                </div>

         

            </div>
        </div>

        <div className="Footer_Part_CharacterProfile">

            <div className="Total_Achievements_Parent">
            <div className="Total_Achievements_CharacterProfile_PartOne">
                Total Achievements 
            </div>
            <div className="Total_Achievements_CharacterProfile_PartTwo">
                00
            </div>
            </div>

            <div className="Birthday_Parent">
            <div className="Birthday_CharacterProfile_PartOne">
                Birthday
            </div>
            <div className="Birthday_CharacterProfile_PartTwo">
                 00 / 00 
            </div>
            </div>
        </div>



        
    </div>
</div>






</>

    )
}


export default CharacterProfile