import { useState, type Dispatch, type SetStateAction, useEffect } from 'react' 
import "./ShopOverlay.css"
import ShopItemCard from "./ShopItemCard"
import { shopItems } from "../../data/shopItems"
import type { ShopItem } from "../../types/ShopItem"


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

{/* der Header Part vom Shop (OBEN)*/}
<div className="ShopOverlayHeaderParent">
<div className="ShopOverlayHeaderMiddle">    
<div className="ShopTitleOverlay">
    <p>SHOP</p>
</div>
</div> 

<div className="ShopOverlayHeaderRight">
<div className="CloseOverlayButton">
    <button className="CloseOverlayShop" onClick={props.onShopXButtonClick}>X</button>
</div>
</div>
</div>
{/*  der Part Unterm Header mit dem Jeweiligen Shop sections */}
<div className="UnderHeaderShopOverlay">     

{/* () => das Zeichen bedeutet. CallbackFunktion. = damit die Funktion erst wenn geklickt wurde ausgeführt wird! */}
<div className="ShopOverlayCategorieButtons">
    <button className="AvatarsButton" onClick={() => handleShopCategoryChange("avatar")}>Avatar</button>  
    <button className="TitlesButton" onClick={() => handleShopCategoryChange("title")}>Title</button>
    <button className="BannersButton" onClick={() =>handleShopCategoryChange("banner")}>Banner</button>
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
      > - </button>
    </div>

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
    <div className="LeftSide_RightArrow">
        <button className='LS_RightArrowButton'
         onClick={handleNextCatalogPage} 
         disabled={currentItemsCatalogPage === totalCatalogPages - 1}
         >-</button>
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

<div className="TextPartFooterPart">
    <p>Welcome to the guild Shop Traveler, feel free to poke around.
    </p>
    {/* <p>perhaps you will find thy hearts true desire! Do not get lost!</p> */}
</div>


</div>


</div>
</div>



</>
)


}

export default ShopOverlay