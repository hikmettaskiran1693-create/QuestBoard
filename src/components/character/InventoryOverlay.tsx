import { useState } from 'react' 
import "./InventoryOverlay.css"
import { shopItems } from "../../data/shopItems"
import type { ShopItem } from "../../types/ShopItem"



type InventoryOverlayProps = {
onInventoryXButtonClick: () => void  // Inventory schließen mit "X"
handleUnequipShopItem:(item: ShopItem) => void
handleEquipShopItem:(item: ShopItem) => void
isItemDefault:(item: ShopItem)=> boolean
isItemEquipped:(item: ShopItem)=> boolean
ownedItems: string[]
}

function InventoryOverlay(props: InventoryOverlayProps){

    // Filter damit wir alle passenden items fürs Inventory bekommen
    const validOwnedShopItems = shopItems.filter(
        (shopItem) => { // WODURCH du gehen willst.
            if(props.ownedItems.includes(shopItem.id)) {   // enthält.... die ID von shopITEM
                return true
            } else {
                return false
            }
                
        }
    )

      // für die Pagination zwischen den Shop Kategorien
      const [currentInventoryCategory, setCurrentInventoryCategory] = useState("avatar") // StartWert welche Kategorie gerade aktiv ist.
    
     const filteredShopItems = validOwnedShopItems.filter((shopItem) => {
        if (shopItem.category === currentInventoryCategory) {
          return true
        } else {
          return false
        }
      })

      // Funktion um Kategorie Seite zu wechseln und KatalogSeite wieder auf 0 Setzen!
      function handleInventoryCategoryChange(category: ShopItem["category"]) {
      setCurrentInventoryCategory(category)
      setSelectedInventoryShopItem(null)

}

// für die Speicherung des current Shopitems für die Anzeige Rechts.
const [selectedInventoryShopItem, setSelectedInventoryShopItem]=useState<ShopItem | null>(null)

//Funktion was passieren soll nachdem die ShopItemCard geklickt wurde
function handleInventoryItemCardClick(item: ShopItem){
  setSelectedInventoryShopItem(item)

}
    return (
    <>
<div className="InventoryOverlay_Backdrop">

<div className="InventoryOverlay_Overlay">


<div className="InventoryOverlayParent">

{/* Items Preview Part */}
   <div className="InventoryleftPart">

<div className="InventoryItemsCategory">
    <button className="InventoryCategoryAvatarButton" onClick={() =>handleInventoryCategoryChange("avatar")}>AVATAR</button>
    <button className="InventoryCategoryTitleButton" onClick={() =>handleInventoryCategoryChange("title")}>TITLE</button>
    <button className="InventoryCategoryBannerButton" onClick={() =>handleInventoryCategoryChange("banner")}>BANNER</button>
</div>

<div className="InventoryItemsOwnedPart">
    {filteredShopItems.map((shopItem) => (
  <div className='InventoryItemSlots'
  onClick={() => handleInventoryItemCardClick(shopItem)}
  key={shopItem.id}>
    <p>{shopItem.name}</p>
  </div>
))}
</div>
   </div>

{/* Floating picked Item Part */}
<div className="InventoryMiddlePart">

<div className="InventoryMiddlePickedItemShowcase">
    <p>{selectedInventoryShopItem?.name}</p>
</div>

<div className="InventoryMiddlePickedItemPodest">
    <p>PLACEHOLDER</p>
</div>


</div>

{/* Item Detail Showcase Part */}
<div className="InventoryRightPart">

<div className="InventoryRightPartItemDetailsName">
    <p>{selectedInventoryShopItem?.name}</p>
</div>

<div className="InventoryRightPartItemDetailsInfo">
    <p className="InventoryRightPartRarity">{selectedInventoryShopItem?.rarity}</p>
    <p className="InventoryRightPartDescription">{selectedInventoryShopItem?.description}</p>
</div>

<div className="InventoryRightPartItemDetailsEquipUnequipButtons">
  
{
   selectedInventoryShopItem !== null
  ? (
      props.isItemEquipped(selectedInventoryShopItem)
        ? (
            props.isItemDefault(selectedInventoryShopItem)
              ? <button className='InventoryRightPartEquippedButton' disabled>Equipped</button>

              :  
              <>
              <button className="InventoryRightPartUnequipButton"
     onClick={() => {
        if (selectedInventoryShopItem){
         props.handleUnequipShopItem(selectedInventoryShopItem)
        }}}
    >unequip</button>

    <button className='InventoryRightPartEquippedButton' disabled>Equipped</button>
    
    </>
          )
          
        :  <button className="InventoryRightPartEquipButton"
            onClick={() => {
        if (selectedInventoryShopItem){
         props.handleEquipShopItem(selectedInventoryShopItem)
        }}}>equip</button>
    )
  : null
    }
</div>

</div>

<div className="InventoryCloseXButton">
    <button className="InventoryItemCloseXButton" onClick={props.onInventoryXButtonClick}>X</button>
</div>

</div>
</div>
</div>
    </>
    )

}

export default InventoryOverlay