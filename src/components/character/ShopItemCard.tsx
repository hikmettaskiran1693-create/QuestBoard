import type { ShopItem } from "../../types/ShopItem"
import "./ShopItemCard.css"

import commonRaritySymbol from "../../assets/characterPageAssets/characterPageShopAssets/commonRaritySymbol.svg"
import goldenRaritySymbol from "../../assets/characterPageAssets/characterPageShopAssets/goldenRaritySymbol.svg"
import legendaryRaritySymbol from "../../assets/characterPageAssets/characterPageShopAssets/legendaryRaritySymbol.svg"
import rareRaritySymbol from "../../assets/characterPageAssets/characterPageShopAssets/rareRaritySymbol.svg"
import travellerRaritySymbol from "../../assets/characterPageAssets/characterPageShopAssets/travellerRaritySymbol.svg"

type ShopItemCardProps = {
item: ShopItem
onShopItemCardClick: (item: ShopItem) => void // beim Klick von ShopItemCard wird ein Item von ShopItem gezeigt
}


function ShopItemCard(props: ShopItemCardProps){

    const rarityAssets = {
    traveller: travellerRaritySymbol,
    common: commonRaritySymbol,
    rare: rareRaritySymbol,
    golden: goldenRaritySymbol,
    legendary: legendaryRaritySymbol
}

    return (
<>

<div
  className={`ShopItemCard ShopItemCard--${props.item.rarity}`}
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
                    <img
                      className="shopRaritySymbol"
                      src={rarityAssets[props.item.rarity]}
                      alt=""
                     />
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