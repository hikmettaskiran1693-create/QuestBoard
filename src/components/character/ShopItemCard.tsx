import type { ShopItem } from "../../types/ShopItem"
import { raritySymbols } from "../../data/raritySymbols"
import "./ShopItemCard.css"

type ShopItemCardProps = {
item: ShopItem
onShopItemCardClick: (item: ShopItem) => void // beim Klick von ShopItemCard wird ein Item von ShopItem gezeigt
}


function ShopItemCard(props: ShopItemCardProps){

    return (
<>

<div className="ShopItemCard"
 onClick={() => props.onShopItemCardClick(props.item)}
 >
        <div className="ShopItemCardOuterBox">

        <div className="ShopItemLeftPart">
            <div className="ShopItemLeftPart_AVATAR">
                 <p>IMAGE</p>
            </div>
        </div>



        <div className="ShopItem_RightPart">
            <div className="RightPartPriceSection">
                <p>{props.item.price} {props.item.currency}</p>
                </div>

                <div className="RightPartRarityNameSection">
                    <div className="RP_RaritySection">
                        <p>{raritySymbols[props.item.rarity]}</p>
                    </div>
                    <div className="RP_NameSection">
                          <p>{props.item.name}</p>
                    </div>
                </div>

                <div className="RightPartDescriptionSection">
                    <p>{props.item.description}</p>
                </div>
            
        </div>
        </div>
    </div>

</>
    )

}


export default ShopItemCard