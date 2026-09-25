import type { Quest } from "../types/Quest"
import type { QuestDraft } from "../types/QuestDraft"

export function calculateRewardsFromQuest (quest:Quest | QuestDraft, currentLevel:number){  // für Rewards
let xp = 0 // Das zurückgegeben wird nach einer Quest
let coins = 0 // ""
let gems = 0  // ""
let xpMultiplikator = 1


if(quest.questType === "daily") {

if(quest.difficulty ==="easy"){
xp+= 40
coins+=1000


} else if (quest.difficulty ==="medium"){
xp+=70
coins+=1750

}else if (quest.difficulty ==="hard"){
xp+=110
coins+=2750
}
}

if(quest.questType ==="weekly" && quest.weeklyTargetDays !== undefined){ // ist die Quest Weekly und hat TargetDays

if(quest.difficulty ==="easy"){
xp += 50 + ((quest.weeklyTargetDays -1) * 15)   
switch (quest.weeklyTargetDays) {
 case 1:
 coins+=2500 
 break

 case 2:
  coins+=3000 
  break

   case 3:
  coins+=3750 
  break

   case 4:
  coins+=4200 
  break

   case 5:
  coins+=5300 
  break

   case 6:
  coins+=6000 
  break

   case 7:
  coins+=7500 
  break
}

} else if (quest.difficulty ==="medium"){
xp += 85 + ((quest.weeklyTargetDays -1) * 25)   
switch (quest.weeklyTargetDays) {
  case 1:
    coins+=3000
    break

    case 2:
      coins+=4000
    break

    case 3:
      coins+=4800
      gems+=10
    break

    case 4:
      coins+=5400
      gems+=20
    break

    case 5:
      coins+=6700
      gems+=30
    break

    case 6:
      coins+=7300
      gems+=45
    break

    case 7:
      coins+=8200
      gems+=60
    break
}


} else if (quest.difficulty ==="hard"){
xp += 130 + ((quest.weeklyTargetDays -1) * 40)   
switch (quest.weeklyTargetDays) {

  case 1:
    coins+=4200
    gems+=20
    break

    case 2:
      coins+=5325
      gems+=30
    break

    case 3:
      coins+=6220
      gems+=45
    break

    case 4:
      coins+=7600
      gems+=60
    break

    case 5:
      coins+=8900
      gems+=70
    break

    case 6:
      coins+=10500
      gems+=85
    break

    case 7:
      coins+=15000
      gems+=100
    break
}
}
}

if(currentLevel >= 10 && currentLevel <= 19) {
  xpMultiplikator=1.10

} else if (currentLevel >= 20 && currentLevel <= 29){
 xpMultiplikator=1.20

}else if(currentLevel >= 30 && currentLevel <= 39){
 xpMultiplikator=1.35

}else if(currentLevel >= 40 && currentLevel < 50){
 xpMultiplikator=1.50
}


xp = Math.round(xp * xpMultiplikator)  // damit der XP später anhand ansteigendem LEVEL sich multipliziert.





return {
xp,
coins,
gems
}


}
