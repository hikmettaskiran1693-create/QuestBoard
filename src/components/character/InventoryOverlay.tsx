import { useState } from 'react' 
import "./InventoryOverlay.css"
import { shopItems } from "../../data/shopItems"
import type { ShopItem } from "../../types/ShopItem"

import inventoryCloudLeftTop from "../../assets/characterPageAssets/characterPageInventoryAssets/inventoryCloudLeftTop.svg"
import inventoryCloudMidBtm from "../../assets/characterPageAssets/characterPageInventoryAssets/inventoryCloudMidBtm.svg"
import inventoryCloudRightTop from "../../assets/characterPageAssets/characterPageInventoryAssets/inventoryCloudRightTop.svg"

import inventoryCurrentCategoryCard from "../../assets/characterPageAssets/characterPageInventoryAssets/inventoryCurrentCategoryCard.svg"

import inventoryEquipButtonCard from "../../assets/characterPageAssets/characterPageInventoryAssets/inventoryEquipButtonCard.svg"
import inventoryUnequipButtonCard from "../../assets/characterPageAssets/characterPageInventoryAssets/inventoryUnequipButtonCard.svg"

import inventoryItemFloatShadow from "../../assets/characterPageAssets/characterPageInventoryAssets/inventoryItemFloatShadow.svg"
import inventoryItemFloatSlot from "../../assets/characterPageAssets/characterPageInventoryAssets/inventoryItemFloatSlot.svg"
import inventoryItemSlotCard from "../../assets/characterPageAssets/characterPageInventoryAssets/inventoryItemSlotCard.svg"

import inventoryLeftOrnamentBtm from "../../assets/characterPageAssets/characterPageInventoryAssets/inventoryLeftOrnamentBtm.svg"
import inventoryLeftOrnamentTop from "../../assets/characterPageAssets/characterPageInventoryAssets/inventoryLeftOrnamentTop.svg"

import inventoryMidOrnamentBtm from "../../assets/characterPageAssets/characterPageInventoryAssets/inventoryMidOrnamentBtm.svg"
import inventoryMidOrnamentTop from "../../assets/characterPageAssets/characterPageInventoryAssets/inventoryMidOrnamentTop.svg"

import inventoryRightNameCard from "../../assets/characterPageAssets/characterPageInventoryAssets/inventoryRightNameCard.svg"

import inventoryRightOrnamentBtm from "../../assets/characterPageAssets/characterPageInventoryAssets/inventoryRightOrnamentBtm.svg"
import inventoryRightOrnamentTop from "../../assets/characterPageAssets/characterPageInventoryAssets/inventoryRightOrnamentTop.svg"

import inventoryTitleFlower from "../../assets/characterPageAssets/characterPageInventoryAssets/inventoryTitleFlower.svg"
import inventoryXButtonDesign from "../../assets/characterPageAssets/characterPageInventoryAssets/inventoryXButtonDesign.svg"


// Rarity Symbole
import commonRaritySymbol from "../../assets/characterPageAssets/characterPageShopAssets/commonRaritySymbol.svg"
import goldenRaritySymbol from "../../assets/characterPageAssets/characterPageShopAssets/goldenRaritySymbol.svg"
import legendaryRaritySymbol from "../../assets/characterPageAssets/characterPageShopAssets/legendaryRaritySymbol.svg"
import rareRaritySymbol from "../../assets/characterPageAssets/characterPageShopAssets/rareRaritySymbol.svg"
import travellerRaritySymbol from "../../assets/characterPageAssets/characterPageShopAssets/travellerRaritySymbol.svg"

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

    const rarityAssets = {
    traveller: travellerRaritySymbol,
    common: commonRaritySymbol,
    rare: rareRaritySymbol,
    golden: goldenRaritySymbol,
    legendary: legendaryRaritySymbol
}

    return (
    <>

<div className="InventoryOverlay_Backdrop">

<div className="InventoryOverlay_Overlay">

<img
className="inventoryCloudLeftTop"
src={inventoryCloudLeftTop}
alt=""
/>

<img
className="inventoryCloudMidBtm"
src={inventoryCloudMidBtm}
alt=""
/>

<img
className="inventoryCloudRightTop"
src={inventoryCloudRightTop}
alt=""
/>

<img
className="inventoryLeftOrnamentTop"
src={inventoryLeftOrnamentTop}
alt=""
/>

<img
className="inventoryLeftOrnamentBtm"
src={inventoryLeftOrnamentBtm}
alt=""
/>

<img
className="inventoryMidOrnamentTop"
src={inventoryMidOrnamentTop}
alt=""
/>

<img
className="inventoryMidOrnamentBtm"
src={inventoryMidOrnamentBtm}
alt=""
/>

<img
className="inventoryRightOrnamentTop"
src={inventoryRightOrnamentTop}
alt=""
/>

<img
className="inventoryRightOrnamentBtm"
src={inventoryRightOrnamentBtm}
alt=""
/>

<div className="InventoryOverlayTitle">

<span>Inventory</span>

<img
className="inventoryTitleFlower"
src={inventoryTitleFlower}
alt=""
/>

</div>


<div className="InventoryOverlayParent">

{/* Items Preview Part */}
<div className="InventoryleftPart">

<div className="InventoryItemsCategory">

<button
className="InventoryCategoryAvatarButton"
onClick={() =>handleInventoryCategoryChange("avatar")}
>

{currentInventoryCategory === "avatar" && (
<img
className="inventoryCurrentCategoryCard"
src={inventoryCurrentCategoryCard}
alt=""
/>
)}

<span>Avatar</span>

</button>


<button
className="InventoryCategoryTitleButton"
onClick={() =>handleInventoryCategoryChange("title")}
>

{currentInventoryCategory === "title" && (
<img
className="inventoryCurrentCategoryCard"
src={inventoryCurrentCategoryCard}
alt=""
/>
)}

<span>Title</span>

</button>


<button
className="InventoryCategoryBannerButton"
onClick={() =>handleInventoryCategoryChange("banner")}
>

{currentInventoryCategory === "banner" && (
<img
className="inventoryCurrentCategoryCard"
src={inventoryCurrentCategoryCard}
alt=""
/>
)}

<span>Banner</span>

</button>

</div>


<div className="InventoryItemsOwnedFrame">

<img
className="inventoryItemSlotCard"
src={inventoryItemSlotCard}
alt=""
/>

<div className="InventoryItemsOwnedPart">

{filteredShopItems.map((shopItem) => (

<div
className='InventoryItemSlots'
onClick={() => handleInventoryItemCardClick(shopItem)}
key={shopItem.id}
>

<p>{shopItem.name}</p>

</div>

))}

</div>

</div>

</div>


{/* Floating picked Item Part */}
<div className="InventoryMiddlePart">

<div className="InventoryMiddlePickedItemShowcase">

<img
className="inventoryItemFloatSlot"
src={inventoryItemFloatSlot}
alt=""
/>

<p>Image coming soon...</p>

</div>


<div className="InventoryMiddlePickedItemPodest">

<img
className="inventoryItemFloatShadow"
src={inventoryItemFloatShadow}
alt=""
/>

</div>

</div>


{/* Item Detail Showcase Part */}
<div className="InventoryRightPart">

<div className="InventoryRightPartItemDetailsName">

<img
className="inventoryRightNameCard"
src={inventoryRightNameCard}
alt=""
/>

<p>{selectedInventoryShopItem?.name}</p>

</div>


<div className="InventoryRightPartItemDetailsInfo">

<div className="InventoryRightPartRarityRow">

    {selectedInventoryShopItem && (
        <img
            className="InventoryRightPartRaritySymbol"
            src={rarityAssets[selectedInventoryShopItem.rarity]}
            alt=""
        />
    )}

    <div className="InventoryRightPartRarity">
        {selectedInventoryShopItem?.rarity}
    </div>

</div>

<p className="InventoryRightPartDescription">
{selectedInventoryShopItem?.description}
</p>

</div>


<div className="InventoryRightPartItemDetailsEquipUnequipButtons">
  
{
   selectedInventoryShopItem !== null
  ? (
      props.isItemEquipped(selectedInventoryShopItem)
        ? (
            props.isItemDefault(selectedInventoryShopItem)
              ? (
                
                <button
                className='InventoryRightPartEquippedButton'
                disabled
                >

                <img
                className="inventoryEquipButtonCard"
                src={inventoryEquipButtonCard}
                alt=""
                />

                <span>Equipped</span>

                </button>

              )

              :  
              <>

              <button
              className="InventoryRightPartUnequipButton"
              onClick={() => {
                if (selectedInventoryShopItem){
                 props.handleUnequipShopItem(selectedInventoryShopItem)
                }
              }}
              >

              <img
              className="inventoryUnequipButtonCard"
              src={inventoryUnequipButtonCard}
              alt=""
              />

              <span>Unequip</span>

              </button>


              <button
              className='InventoryRightPartEquippedButton'
              disabled
              >

              <img
              className="inventoryEquipButtonCard"
              src={inventoryEquipButtonCard}
              alt=""
              />

              <span>Equipped</span>

              </button>
    
              </>
          )
          
        : (
            
            <button
            className="InventoryRightPartEquipButton"
            onClick={() => {
                if (selectedInventoryShopItem){
                 props.handleEquipShopItem(selectedInventoryShopItem)
                }
            }}
            >

            <img
            className="inventoryEquipButtonCard"
            src={inventoryEquipButtonCard}
            alt=""
            />

            <span>Equip</span>

            </button>

        )
    )

  : null
}

</div>

</div>


<div className="InventoryCloseXButton">

    <img
        className="inventoryXButtonDesign"
        src={inventoryXButtonDesign}
        alt=""
    />

    <button
        className="InventoryItemCloseXButton"
        onClick={props.onInventoryXButtonClick}
        aria-label="Close inventory"
    />

</div>

</div>
</div>
</div>

    </>
    )

}


export default InventoryOverlay