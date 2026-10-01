import { useState, type Dispatch, type SetStateAction, useEffect } from 'react' 
import "./ShopOverlay.css"
import ShopItemCard from "./ShopItemCard"
import { shopItems } from "../../data/shopItems"
import type { ShopItem } from "../../types/ShopItem"

import shopCategorieActive from "../../assets/characterPageAssets/characterPageShopAssets/shopCategorieActive.svg"
import shopCategorieSelector from "../../assets/characterPageAssets/characterPageShopAssets/shopCategorieSelector.svg"

import shopCloudLeftBtm from "../../assets/characterPageAssets/characterPageShopAssets/shopCloudLeftBtm.svg"
import shopCloudLeftTop from "../../assets/characterPageAssets/characterPageShopAssets/shopCloudLeftTop.svg"
import shopCloudRightMid from "../../assets/characterPageAssets/characterPageShopAssets/shopCloudRightMid.svg"

import shopHangerLeftFirst from "../../assets/characterPageAssets/characterPageShopAssets/shopHangerLeftFirst.svg"
import shopHangerLeftSecond from "../../assets/characterPageAssets/characterPageShopAssets/shopHangerLeftSecond.svg"
import shopHangerRightFirst from "../../assets/characterPageAssets/characterPageShopAssets/shopHangerRightFirst.svg"
import shopHangerRightSecond from "../../assets/characterPageAssets/characterPageShopAssets/shopHangerRightSecond.svg"

import shopLampAsset from "../../assets/characterPageAssets/characterPageShopAssets/shopLampAsset.svg"

import shopLeftArrow from "../../assets/characterPageAssets/characterPageShopAssets/shopLeftArrow.svg"
import shopRightArrow from "../../assets/characterPageAssets/characterPageShopAssets/ShopRightArrow.svg"

import shopOrnamentsLeftBtm from "../../assets/characterPageAssets/characterPageShopAssets/shopOrnamentsLeftBtm.svg"
import shopOrnamentsLeftTop from "../../assets/characterPageAssets/characterPageShopAssets/shopOrnamentsLeftTop.svg"
import shopOrnamentsMidBtm from "../../assets/characterPageAssets/characterPageShopAssets/shopOrnamentsMidBtm.svg"
import shopOrnamentsMidTop from "../../assets/characterPageAssets/characterPageShopAssets/shopOrnamentsMidTop.svg"
import shopOrnamentsRightBtm from "../../assets/characterPageAssets/characterPageShopAssets/shopOrnamentsRightBtm.svg"
import shopOrnamentsRightTop from "../../assets/characterPageAssets/characterPageShopAssets/shopOrnamentsRightTop.svg"

import shopOwnerTalkTag from "../../assets/characterPageAssets/characterPageShopAssets/shopOwnerTalkTag.svg"
import shopTitleBanner from "../../assets/characterPageAssets/characterPageShopAssets/shopTitleBanner.svg"
import shopXbutton from "../../assets/characterPageAssets/characterPageShopAssets/shopXbutton.svg"

type ShopOverlayProps = {
onShopXButtonClick: () => void  // Shop schließen mit "X"
handleUnequipShopItem:(item: ShopItem) => void
handleEquipShopItem:(item: ShopItem) => void
isItemDefault:(item: ShopItem)=> boolean
isItemEquipped:(item: ShopItem)=> boolean // Boolean statt void weil die funktion true oder false zurückgibt!
coins : number
gems: number
ownedItems: string[]
equippedAvatar : string
equippedTitle: string
equippedBanner: string
setCoins: Dispatch<SetStateAction<number>> 
setGems: Dispatch<SetStateAction<number>> 
setOwnedItems: Dispatch<SetStateAction<string[]>>
setEquippedAvatar: Dispatch<SetStateAction<string>>
setEquippedTitle:Dispatch<SetStateAction<string>>
setEquippedBanner:Dispatch<SetStateAction<string>>
}

function ShopOverlay (props: ShopOverlayProps){

    // State für FehlerMeldungen
    const [purchaseMessage, setPurchaseMessage]=useState<string | null>(null)

    // funktion für die das kaufen eines Items
    function handlePurchaseShopItem(item:ShopItem){
        if(props.ownedItems.includes(item.id)){   // Item schon gekauft? funktion beenden nichts doppelt zahlen!
            return
        }
         if(item.currency === "free"){   // wenn das Item "free" ist wird das bisherige ownedItems mit dem neuem Item.id ergänzt
       props.setOwnedItems([       // Bei array brauchen wir [. . .] und bei Objekten {. . .}, da ownedItems ein String[] ist brauchen wir []
        ...props.ownedItems,
        item.id
       ])
       setPurchaseMessage(null)
       } else if(item.currency === "coins") {
    if(props.coins < item.price) {
        setPurchaseMessage("Not enough coins, traveller!")
    } else {
        props.setCoins(                               // Ziehe den benötigen Betrag ab
            (previousCoins) => previousCoins - item.price
        )
        props.setOwnedItems([
            ...props.ownedItems,
            item.id
        ])
        setPurchaseMessage(null)
    }
    } else if (item.currency ==="gems") { // Wenn das Item "gems" benötigt
        if(props.gems < item.price){
            setPurchaseMessage("Not enough gems, traveller!")
        }   else { 
        props.setGems(
            (previousGems) => previousGems - item.price
        )
        props.setOwnedItems([
            ...props.ownedItems,
            item.id
        ])
        setPurchaseMessage(null)
       }
       }
    } 

    // USE EFFECT für das verschwinden der Fehlermeldung nach 2 sek
useEffect(() => {
  if (purchaseMessage !== null) {

    const timeout = setTimeout(() => {
      setPurchaseMessage(null)
    }, 2000)

    return () => {
      clearTimeout(timeout)
    }
  }
}, [purchaseMessage])


// für die Speicherung des current Shopitems für die Anzeige Rechts.
const [selectedShopItem, setSelectedShopItem]=useState<ShopItem | null>(null)

//Funktion was passieren soll nachdem die ShopItemCard geklickt wurde
function handleShopItemCardClick(item: ShopItem){
  setSelectedShopItem(item)

}

    // für die Pagination zwischen den Shop Kategorien
  const [currentShopCategory, setCurrentShopCategory] = useState("avatar") // StartWert welche Kategorie gerade aktiv ist.

 const filteredShopItems = shopItems.filter((shopItem) => {
    if (shopItem.category === currentShopCategory) {
      return true
    } else {
      return false
    }
  })

// für die Pagnation zwischen den ShopCatalog //
const [currentItemsCatalogPage, setCurrentItemsCatalogPage] = useState(0) // 0 weil wir die plus einer Seite rechnen müssen also hochrechnen
const startIndex = currentItemsCatalogPage * 6
const visiblefilteredShopItems = filteredShopItems.slice(startIndex, startIndex + 6) // Pro Katalog seite genau 6 Items

// Sodass jede Seite nur 3 pro Seite Items anzeigt //
const leftShopItems = visiblefilteredShopItems.slice(0,3)  // liest den Array und verändert den ursprünglichen Array nicht
const rightShopItems = visiblefilteredShopItems.slice(3,6)

// damit auch genau soviele Seiten angezeigt werden wie Benötigt.
const totalCatalogPages = Math.ceil(filteredShopItems.length / 6)

//Funktion sodass wir beim klick des rechten Pfeils die katalog seite wechseln.
function handleNextCatalogPage() {   
    if (currentItemsCatalogPage < totalCatalogPages -1) {
setCurrentItemsCatalogPage(
    (previousPage) => previousPage +1

  )
 }
}

// Funktion sodass wir beim klick des linken Pfeils die Katalog seite wechseln
function handlePreviousCatalogPage() {
if(currentItemsCatalogPage > 0){
    setCurrentItemsCatalogPage(
        (previousPage) => previousPage -1
    )
 }

}

// Funktion um Kategorie Seite zu wechseln und KatalogSeite wieder auf 0 Setzen!
function handleShopCategoryChange(category: ShopItem["category"]) {
setCurrentShopCategory(category)
setCurrentItemsCatalogPage(0)
setSelectedShopItem(null)
}

// State damit wir wissen das der selectedItem ownend ist.
const isSelectedItemOwned =
selectedShopItem !== null && 
props.ownedItems.includes(selectedShopItem.id)



return (
<>
<div className="ShopOverlay_Backdrop">

<div className="ShopOverlay_Overlay">

<img
  className="shopCloudLeftTop"
  src={shopCloudLeftTop}
  alt=""
/>

<img
  className="shopCloudLeftBtm"
  src={shopCloudLeftBtm}
  alt=""
/>

<img
  className="shopCloudRightMid"
  src={shopCloudRightMid}
  alt=""
/>


{/* RESTLICHE DEKO ASSETS */}

<img
  className="shopHangerLeftFirst"
  src={shopHangerLeftFirst}
  alt=""
/>

<img
  className="shopHangerLeftSecond"
  src={shopHangerLeftSecond}
  alt=""
/>

<img
  className="shopHangerRightFirst"
  src={shopHangerRightFirst}
  alt=""
/>

<img
  className="shopHangerRightSecond"
  src={shopHangerRightSecond}
  alt=""
/>

<img
  className="shopLampAsset"
  src={shopLampAsset}
  alt=""
/>



{/* der Header Part vom Shop (OBEN)*/}
<div className="ShopOverlayHeaderParent">
<div className="ShopOverlayHeaderMiddle">    
    <img
  className="shopTitleBanner"
  src={shopTitleBanner}
  alt=""
/>
<div className="ShopTitleOverlay">
    <p>Guild Shop</p>
</div>
</div> 

<div className="ShopOverlayHeaderRight">

    <div className="CloseOverlayButton">

        <img
            className="shopXbutton"
            src={shopXbutton}
            alt=""
        />

        <button
            className="CloseOverlayShop"
            onClick={props.onShopXButtonClick}
            aria-label="Close shop"
        />

    </div>

</div>
</div>


{/*  der Part Unterm Header mit dem Jeweiligen Shop sections */}
<div className="UnderHeaderShopOverlay">     

    <img
  className="shopCategorieSelector"
  src={shopCategorieSelector}
  alt=""
/>

{/* () => das Zeichen bedeutet. CallbackFunktion. = damit die Funktion erst wenn geklickt wurde ausgeführt wird! */}
<div className="ShopOverlayCategorieButtons">
    <button className={"AvatarsButton" +
    (currentShopCategory === "avatar"
        ? " ShopCategoryButtonActive"
        : "" )
    }
     onClick={() => handleShopCategoryChange("avatar")}>
        <img
        className="shopCategorieActive"
        src={shopCategorieActive}
       alt=""
       />

     <span>Avatar</span>
     </button>  


    <button className={"TitlesButton" +
(currentShopCategory === "title"
    ? " ShopCategoryButtonActive"
    : "")
     } 
    onClick={() => handleShopCategoryChange("title")}>

        <img
        className="shopCategorieActive"
        src={shopCategorieActive}
       alt=""
       />
       <span>Title</span>
        </button>

    <button className={"BannersButton" +
( currentShopCategory === "banner" 
    ? " ShopCategoryButtonActive"
    : "")
    }
    onClick={() =>handleShopCategoryChange("banner")}>

        <img
        className="shopCategorieActive"
        src={shopCategorieActive}
       alt=""
       />
       <span>Banner</span>
        </button>
</div>
</div>


{/* der Part Mit den Items und der Ansicht des gewählten Items */}
<div className="MiddlePartShopOverlay">

{/* Left Side of Middle Part */}
<div className="MiddlePart_LeftSide">
    <div className="LeftSide_LeftArrow">
    <button className='LS_LeftArrowButton'
     onClick={handlePreviousCatalogPage}
      disabled={currentItemsCatalogPage === 0}
      > 
        <img
    className="shopLeftArrow"
    src={shopLeftArrow}
    alt=""
  />
      </button>
    </div>


  <div className="ShopItemsCatalogParent">
  
  <img
  className="shopOrnamentsLeftTop"
  src={shopOrnamentsLeftTop}
  alt=""
  />

<img
  className="shopOrnamentsLeftBtm"
  src={shopOrnamentsLeftBtm}
  alt=""
/>

<img
  className="shopOrnamentsMidTop"
  src={shopOrnamentsMidTop}
  alt=""
/>

<img
  className="shopOrnamentsMidBtm"
  src={shopOrnamentsMidBtm}
  alt=""
/>

<img
  className="shopOrnamentsRightTop"
  src={shopOrnamentsRightTop}
  alt=""
/>

<img
  className="shopOrnamentsRightBtm"
  src={shopOrnamentsRightBtm}
  alt=""
/>


    <div className="LeftSide_ItemsCatalogLeft">
       
       {leftShopItems.map((shopItem) => 
    
       ( <ShopItemCard 
        key={shopItem.id}  // jede von Map erzeugte Komponente benötigt eine KEY der auch von Komp. zu Komp. unterschiedlich ist.
        item={shopItem}
        onShopItemCardClick={handleShopItemCardClick}
        />))}
    </div>



    <div className="LeftSide_ItemsCatalogRight">
   

{rightShopItems.map((shopItem) => 
    
       ( <ShopItemCard 
        key={shopItem.id}  
        item={shopItem}
         onShopItemCardClick={handleShopItemCardClick}
        />))}


    </div>
    </div>



    <div className="LeftSide_RightArrow">
        <button className='LS_RightArrowButton'
         onClick={handleNextCatalogPage} 
         disabled={currentItemsCatalogPage === totalCatalogPages - 1}
         >
              <img
    className="shopRightArrow"
    src={shopRightArrow}
    alt=""
  />
         </button>
    </div>
</div>


{/* Right Side Of the MiddlePart */}
    <div className="MiddlePart_RightSide">

    <div className="RightSide_ItemBanner">
        <div className="RightSide_ItemBanner_ItemName">
            {selectedShopItem?.name}
        </div>

        <div className="RightSide_ItemBanner_ItemImage">
            <div className="IMAGE_ITEMSHOWCASE">IMAGE</div>
        </div>

        <div className="RightSide_ItemBanner_ItemDescription">
            <div className="RightSide_ItemBanner_ItemDescriptionRarity">
            <p>{selectedShopItem?.rarity}</p>
            </div>
           
           <div className="RightSide_ItemBanner_ItemDescriptionPrice">
            <p>{selectedShopItem?.price}</p>
           </div>
        </div>
    </div>


    <div className="RightSide_ItemBanner_FunctionButton">

{/* FehlerMeldungsBereich */}
{purchaseMessage !== null && (
  <p className='purchaseMessageStyle'>{purchaseMessage}</p>
)}


{   
selectedShopItem !== null && isSelectedItemOwned
?(
props.isItemEquipped(selectedShopItem) 
? (

props.isItemDefault(selectedShopItem)
? (
    <button className="ItemBanner_EquippedButton" disabled>equipped</button>
)
:
(
    <>

     <button className="ItemBanner_EquippedButton" disabled>equipped</button>
     
   <button className="ItemBanner_UnequipButton"
   onClick={() => {
        if (selectedShopItem){
         props.handleUnequipShopItem(selectedShopItem)
        }}}>unequip</button>  

   
    </>
 )

)

: (
   <button className="ItemBanner_EquipButton"
    onClick={() => {
        if (selectedShopItem){
         props.handleEquipShopItem(selectedShopItem)
        }}}>equip</button>
)

)
:
 (
    <button className="ItemBanner_PurchaseButton" onClick={() => {
                if (selectedShopItem) {
                handlePurchaseShopItem(selectedShopItem)} 
                }} disabled={!selectedShopItem}
                >purchase</button> 
 )
}

        
    </div>
    </div>
</div>


{/* Footer Bereich des Shops */}
<div className="FooterPartShopOverlay">

    <div className="ShopOwnerTag">

        <img
            className="shopOwnerTalkTag"
            src={shopOwnerTalkTag}
            alt=""
        />

        <span className="ShopOwnerName">
            Pyroa
        </span>

    </div>

    <div className="TextPartFooterPart">
        <p>
            Welcome to the guild Shop Traveler, feel free to poke around.
        </p>
    </div>

</div>


</div>
</div>



</>
)


}

export default ShopOverlay