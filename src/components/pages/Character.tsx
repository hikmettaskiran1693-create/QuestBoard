import { useState, type Dispatch, type SetStateAction } from 'react'// Dispatch und SetStateAction sollte ausdrücklich als Type importiert werden. Sind nur TypeScript-Typen und nicht wie UseState eine echte React Funktion zur Laufzeit!
import "./Character.css"
import CharacterProfile from "../character/CharacterProfile"
import ShopOverlay from '../character/ShopOverlay'
import FriendsOverlay from '../character/FriendsOverlay'
import AchievementOverlay from '../character/AchievementOverlay'
import InventoryOverlay from '../character/InventoryOverlay'
import QuestHistoryOverlay from '../character/QuestHistoryOverlay'
import CharacterOverlay from '../character/CharacterOverlay'
import type { ShopItem } from "../../types/ShopItem"

import characterProfileCard from "../../assets/characterPageAssets/characterProfileCard.svg"

type CharacterPageProps = {
coins : number
gems: number
ownedItems: string[]
equippedAvatar : string
equippedTitle: string
equippedBanner: string
currentLevel: number
profileBio: string
setProfileBio:Dispatch<SetStateAction<string>> // Damit wir den setBio aus App bekommen
setCoins: Dispatch<SetStateAction<number>> // Damit wir den setCoins-Setter aus App.tsx als Prop weitergeben können. Dispatch<SetStateAction<number>> beschreibt den Typ eines React-State-Setters für einen number-State.
setGems: Dispatch<SetStateAction<number>> 
setOwnedItems: Dispatch<SetStateAction<string[]>>
setEquippedAvatar: Dispatch<SetStateAction<string>>
setEquippedTitle:Dispatch<SetStateAction<string>>
setEquippedBanner:Dispatch<SetStateAction<string>>
}


function CharacterPage(props: CharacterPageProps) {


    const [activeOverlay, setActiveOverlay]= useState<
  "shop" | "inventory" | "achievements" | "questHistory" | "friends" | "character" | null
>(null)


    function handleOpenOverlay(overlay: "shop" | "inventory" | "achievements" | "questHistory" | "friends" | "character") {   // damit man per Knopf druck den  Overlay öffnet
        setActiveOverlay(overlay)
    }


    function handleCloseOverlay() {  // damit man per Knopf druck den Overlay schließt
        setActiveOverlay(null)
    }

    // Funktion die Equip handled
function handleEquipShopItem(item: ShopItem) {
    if(!props.ownedItems.includes(item.id)) {  // wenn item nicht owned ist
return
    }
switch (item.category) {
    case "avatar":
props.setEquippedAvatar(item.id)
    break

    case "title":
props.setEquippedTitle(item.id)
    break

    case "banner":
props.setEquippedBanner(item.id)
    break
}
}

// Funktion für Unequip 
function handleUnequipShopItem(item: ShopItem) {
 if(!props.ownedItems.includes(item.id)) {  // wenn item nicht owned ist
return
    }
    switch (item.category) {
    case "avatar":
props.setEquippedAvatar("default_Avatar")
    break

    case "title":
props.setEquippedTitle("default_Title")
    break

    case "banner":
props.setEquippedBanner("default_Banner")
    break
}
}

// Funktion um zu prüfen ob Item Default ist
function isItemDefault(item: ShopItem): boolean {
    if(item.rarity === "traveller"){
        return true
    } else {
        return false
    }
}

// Funktion um zu prüfen ob Item equipped ist
function isItemEquipped(item: ShopItem):boolean{
    if(item.category === "avatar"  &&   
  item.id === props.equippedAvatar) {
        return true
    } else if (item.category ==="title" &&
        item.id === props.equippedTitle) {
            return true
        } else if (item.category ==="banner" &&
    item.id === props.equippedBanner){
        return true
    } else {
        return false
    }
}


return (
<>


{activeOverlay === "shop" &&  <ShopOverlay
onShopXButtonClick={handleCloseOverlay}
coins={props.coins}
gems={props.gems}
ownedItems={props.ownedItems}
setCoins={props.setCoins}
setGems={props.setGems}
setOwnedItems={props.setOwnedItems}
equippedAvatar={props.equippedAvatar}
equippedTitle={props.equippedTitle}
equippedBanner={props.equippedBanner}
setEquippedAvatar={props.setEquippedAvatar}
setEquippedTitle={props.setEquippedTitle}
setEquippedBanner={props.setEquippedBanner}
handleEquipShopItem={handleEquipShopItem}
handleUnequipShopItem={handleUnequipShopItem}
isItemDefault={isItemDefault}
isItemEquipped={isItemEquipped}

/>}

{activeOverlay === "friends" && <FriendsOverlay
    onFriendsXButtonClick={handleCloseOverlay}
    />}

{activeOverlay === "achievements" && <AchievementOverlay 
onAchievementXButtonClick={handleCloseOverlay}
/>}

{activeOverlay === "inventory" && <InventoryOverlay 
onInventoryXButtonClick={handleCloseOverlay}
ownedItems={props.ownedItems}
handleEquipShopItem={handleEquipShopItem}
handleUnequipShopItem={handleUnequipShopItem}
isItemDefault={isItemDefault}
isItemEquipped={isItemEquipped}
/>}

{activeOverlay === "questHistory" && <QuestHistoryOverlay 
onQuestHistoryXButtonClick={handleCloseOverlay}
/>}

{activeOverlay === "character" && <CharacterOverlay 
onCharacterXButtonClick={handleCloseOverlay}
/>}



    
    <div className="CharacterPageParent">

{/* Der Hintergrund der Card */}
<img
  className="characterProfileCard"
  src={characterProfileCard}
  alt=""
/>


<div className="LeftSideCharacterPageParent">
<CharacterProfile  
onShopButtonClick={() => handleOpenOverlay("shop")}
onFriendsButtonClick={() => handleOpenOverlay("friends")}
onAchievementsButtonClick={() => handleOpenOverlay("achievements")}
onInventoryButtonClick={() => handleOpenOverlay("inventory")}
onQuestHistoryButtonClick={() => handleOpenOverlay("questHistory")}
onCharacterButtonClick={() => handleOpenOverlay("character")}
equippedAvatar={props.equippedAvatar}
equippedTitle={props.equippedTitle}
equippedBanner={props.equippedBanner}
currentLevel={props.currentLevel}
profileBio={props.profileBio}
setProfileBio={props.setProfileBio}

/>
</div>

<div className="RightSideCharacterPageParent">

</div>

    </div>
    





    
</>
)

}


export default CharacterPage