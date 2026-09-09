


export type ShopItem = {
id: string
name: string
category: "avatar" | "title" | "banner"
rarity: "traveller" | "common" | "rare" | "golden" | "legendary"
price: number
currency: "coins" | "gems" | "free"
image?: string
description: string
}