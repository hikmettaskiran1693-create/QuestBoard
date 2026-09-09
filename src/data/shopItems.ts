import type { ShopItem } from "../types/ShopItem";





 export const shopItems : ShopItem[] = [      // gültige Liste die nur ShopItem-Objekte Akzeptiert.


{   // Avatar Kategorie: 
    id:"default_Avatar",
    name: "default",
    category: "avatar",
    rarity:"traveller",
    price:0,
    currency:"free",
    description: "Welcome to your Journey, Traveller!"
},


{
   id:"cuteDragon_Avatar",
    name: "Dragon",
    category: "avatar",
    rarity:"rare",
    price:12000,
    currency:"coins",
    description: "A tiny dragon that once guarded a forgotten roadside Shrine deep in the woods"
},

{
   id:"cuteFox_Avatar",
    name: "Fox",
    category: "avatar",
    rarity:"golden",
    price:35000,
    currency:"coins",
    description: "A shy little fox!"
},

{
   id:"cuteWhiteFox_Avatar",
    name: "White Fox",
    category: "avatar",
    rarity:"legendary",
    price:250,
    currency:"gems",
    description: "white foxes are rare to be found since the great war of PearlStone"
},


{  // Title Kategorie:
id:"default_Title",
    name: "Traveller",
    category: "title",
    rarity:"traveller",
    price:0,
    currency:"free",
    description: "ready for your journey?"
},


{
id:"richestGem_Title",
    name: "Gem spending Machine",
    category: "title",
    rarity:"legendary",
    price:500,
    currency:"gems",
    description: "someone has a lot of gems to spend"
},

{
id:"dedicatedTraveller_Title",
    name: "Travel Pro",
    category: "title",
    rarity:"rare",
    price:20000,
    currency:"coins",
    description: "continue your work and great fortune will await you"
},



{  // Banner Kategorie:
id:"default_Banner",
    name: "default",
    category: "banner",
    rarity:"traveller",
    price:0,
    currency:"free",
    description: "The beginning.."
},

{
   id:"cuteFood_Banner",
    name: "Delicious Food",
    category: "banner",
    rarity:"common",
    price:1000,
    currency:"coins" ,
    description: "Who could say no to delicious food?!"
},

{
   id:"cuteAnimal_Banner",
    name: "Cute Animal!",
    category: "banner",
    rarity:"rare",
    price:15000,
    currency:"coins" ,
    description: "Aww! Look at these cute animals!"
}


]