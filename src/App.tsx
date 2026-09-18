import { useState, useEffect} from 'react'
import './App.css'
import Sidebar from './components/navigation/Sidebar'
import StartPage from './components/pages/StartPage'
import HomePage from './components/pages/HomePage'
import TodaysAdventurePage from './components/pages/TodaysAdventure'
import QuestLogPage from './components/pages/QuestLog'
import CharacterPage from './components/pages/Character'
import Topbar from './components/navigation/Topbar'
import type { Quest } from './types/Quest'
import MilestoneStreakRewardOverlay from './components/overlays/MilestoneStreakRewardOverlay'
import MilestoneLevelRewardOverlay from './components/overlays/MilestoneLevelRewardOverlay'
import {
  loadNumber,
  loadString,
  loadNullableString,
  loadStringArray,
  loadNumberArray,
  loadQuestArray,
  loadBoolean,
  loadNullableNumber,
  loadAllowedString
} from "./utils/localStorage"  // um das speichern in localStorage einfacher zu machen


// die ganzen Assets für die Seiten importieren
//HomePage
import homeSunFill from "./assets/homePageAssets/HomeSunFill.svg"
import homeSunBorder from "./assets/homePageAssets/HomeSunBorder.svg"   
import HomeMountainLeft from "./assets/homePageAssets/HomeMountainLeft.svg"
import HomeMountainMiddle from "./assets/homePageAssets/HomeMountainMiddle.svg"
import HomeMountainRight from "./assets/homePageAssets/HomeMountainRight.svg"
import HomeCloudMiddle from "./assets/homePageAssets/HomeCloudMiddle.svg"
import HomeCloudRight from "./assets/homePageAssets/HomeCloudRight.svg"
// Todays Adventure
import adventureSunFill from "./assets/adventurePageAssets/adventureSunFill.svg"
import adventureSunBorder from "./assets/adventurePageAssets/adventureSunBorder.svg"
import adventureMountainLeft from "./assets/adventurePageAssets/adventureMountainLeft.svg"
import adventureMountainRightFirst from "./assets/adventurePageAssets/adventureMountainRightFirst.svg"
import adventureMountainRightSecond from "./assets/adventurePageAssets/adventureMountainRightSecond.svg"
import adventureMountainRightBigOne from "./assets/adventurePageAssets/adventureMountainRightBigOne.svg"
import adventureCloudLeft from "./assets/adventurePageAssets/adventureCloudLeft.svg"
import adventureCloudRightT from "./assets/adventurePageAssets/adventureCloudRightT.svg"
import adventureCloudRightB from "./assets/adventurePageAssets/adventureCloudRightB.svg"
//QuestLog
import questLogSun from "./assets/questLogPageAssets/questLogSun.svg"
import questMountainLeft from "./assets/questLogPageAssets/questMountainLeft.svg"
import questMountainRight from "./assets/questLogPageAssets/questMountainRight.svg"
import questCloudLeftB from "./assets/questLogPageAssets/questCloudLeftB.svg"
import questCloudLeftT from "./assets/questLogPageAssets/questCloudLeftT.svg"
import questCloudMiddle from "./assets/questLogPageAssets/questCloudMiddle.svg"
import questCloudRightB from "./assets/questLogPageAssets/questCloudRightB.svg"
import questCloudRightT from "./assets/questLogPageAssets/questCloudRightT.svg"
//Character
import characterSun from "./assets/characterPageAssets/characterSun.svg"
import characterMountainRightOne from "./assets/characterPageAssets/characterMountainRightOne.svg"
import characterMountainRightTwo from "./assets/characterPageAssets/characterMountainRightTwo.svg"
import characterMountainLeft from "./assets/characterPageAssets/characterMountainLeft.svg"
import characterCloudLeftB from "./assets/characterPageAssets/characterCloudLeftB.svg"
import characterCloudLeftT from "./assets/characterPageAssets/characterCloudLeftT.svg"
import characterCloudMiddle from "./assets/characterPageAssets/characterCloudMiddle.svg"
import characterCloudRightB from "./assets/characterPageAssets/characterCloudRightB.svg"
import characterCloudRightT from "./assets/characterPageAssets/characterCloudRightT.svg"


// für die Navigation
import type { NavigationPage } from "./components/navigation/navigationTheme"


// damit App keine Probleme macht beim Sidebar theme
type AppPage = NavigationPage | "StartPage"

function calculateLevelFromXP(totalXP : number) { // parameter (die Klammern)sind dann nötig ich wenn wir z.B. eine Zahl übergeben bekommen soll.
let currentLevel = 0 // hier wird "let" benutzt weil wir ja wollen, dass "0" sich später erhöht. aber bei "const" darf nicht neu etwas zugewiesen werden(in dem Fall level erhöhen)
let remainingXP = totalXP
let XPNeededToLevelUP = 300

while(remainingXP >= XPNeededToLevelUP && currentLevel < 50 ) {   // solang eine Bedinung true ist wird diese ausgeführt
currentLevel++ // damit Level plus 1 wird
remainingXP-=XPNeededToLevelUP // nachdem level UP damit für das erreichte Level verbrauchten XP abgezogen wird sonst constant lvl up

if (currentLevel >= 0 && currentLevel <= 9) {
  XPNeededToLevelUP+=50
} else if (currentLevel >= 10 && currentLevel <= 19){
  XPNeededToLevelUP+=250
} else if(currentLevel >= 20 && currentLevel <= 29){
  XPNeededToLevelUP+=500
}else if(currentLevel >= 30 && currentLevel <= 39){
  XPNeededToLevelUP+=750
}else if(currentLevel >= 40 && currentLevel <= 49){
  XPNeededToLevelUP+=1500
}

}
return {
currentLevel,
XPNeededToLevelUP,
remainingXP
}

}




function calculateRewardsFromQuest (quest:Quest, currentLevel:number){  // für Rewards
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


function calculateStreakRewardMultiplikator(streakBreakCount : number) {
  let streakRewardMultiplikator = 1

  if(streakBreakCount === 1){
     streakRewardMultiplikator =0.8
  } else if(streakBreakCount === 2) {
    streakRewardMultiplikator =0.65
  }else if(streakBreakCount >= 3) {
    streakRewardMultiplikator =0.5
  }
return streakRewardMultiplikator
}

function calculateStreakRewards(milestone : number, streakRewardMultiplikator: number) {
let xp = 0
let coins = 0
let gems = 0 

if(milestone === 7){
  xp+=1250
  coins+=10000
  gems+=150

} else if(milestone === 14){
 xp+=2500
  coins+=20000
  gems+=300

}else if(milestone === 30) {
 xp+=3750
  coins+=30000
  gems+=450
}


xp = Math.round(xp * streakRewardMultiplikator)
coins = Math.round(coins * streakRewardMultiplikator)
gems = Math.round(gems * streakRewardMultiplikator)

return {
xp,
coins,
gems
}

}

function calculateLevelRewards(milestone: number) {  // Fürs erste gibt level nur coins und gems. später nachdem Char fertig ist gibt mehr belohnungen!!
let coins = 0
let gems = 0 

if (milestone === 10){
  coins+=10000
  gems+=100

} else if(milestone ===15) {
  coins+=15000
  gems+=150

}else if(milestone ===20) {
  coins+=20000
  gems+=200

} else if(milestone ===25) {
  coins+=25000
  gems+=250 

} else if(milestone ===30) {
  coins+=30000
  gems+=300

} else if(milestone ===35) {
  coins+=35000
  gems+=350

} else if(milestone ===40) {
  coins+=40000
  gems+=400

} else if(milestone ===45) {
  coins+=45000
  gems+=450

} else if(milestone ===50) {
  coins+=50000
  gems+=500
}

return {
coins,
gems
}

}




 

function App() {
// const [currentPage, setCurrentPage] = useState('Home') //  TypeScript erkennt string deshalb nur "HOME" nötig und nicht die ganzen Seiten
// currentPage auslesen von LocalStorage
/* old: const [currentPage, setCurrentPage] = useState<string>(() => {
  return loadAllowedString("currentPage","Home",["StartPage","Home","Todays Adventure","Quest Log","Character"])
}) */

const [currentPage, setCurrentPage] = useState<AppPage>(() => {
const introSeen = sessionStorage.getItem("introSeen")

if (introSeen === null) {
  return "StartPage"
} else {
  const savedPage = loadAllowedString(
    "currentPage",
    "Home",
    ["Home", "Todays Adventure", "Quest Log", "Character"]
)
return savedPage as NavigationPage
}
})



const [isSettingsOpen, setIsSettingsOpen] = useState(false)

// Coins wird hier erstellt + // auslesen von Localstorage 

const [coins, setCoins] = useState<number>(() => {
return loadNumber("coins",0)
})

// gems mit auslesen von LocalStorage
const [gems, setGems] = useState<number>(() => {
return loadNumber("gems",0)
})

// xp auslesen von localstorage
const [totalXP,setTotalXP] =useState<number>(() => {
return loadNumber("totalXP",0)
})


const {currentLevel, remainingXP, XPNeededToLevelUP} = calculateLevelFromXP(totalXP) // Object Destructuring. Somit haben wir drei einzelne Variablen die wir getrennt nutzen können

//lastDailyRewardCollectedDate auslesen von localStorage
const[lastDailyRewardCollectedDate, setLastDailyRewardCollectedDate]=useState<string|null>(() => { 
return loadNullableString("lastDailyRewardCollectedDate",null)
})
 
// currentStreak auslesen von localStorage
const [currentStreak, setCurrentStreak]=useState<number>(() => { // der geradige Streak
return loadNumber("currentStreak",0)
}) 

//  streakBreakCount auslesen von localStorage
const [streakBreakCount, setStreakBreakCount] =useState<number>(() => { // wie oft wurde der Streak unterbrochen
return loadNumber("streakBreakCount",0)
}) 

const streakRewardMultiplikator = calculateStreakRewardMultiplikator(streakBreakCount) //

// highestStreak auslesen von localStorage
const [highestStreak, setHighestStreak]=useState<number>(() => {// der höchste Streak count
return loadNumber("highestStreak",0)
})  

//LastStreakBreakDate auslesen von localStorage
const [lastStreakBreakDate, setLastStreakBreakDate]=useState<string|null>(() => {// wann das letzte mal der Streak gebrochen wurde (für 6 Monate reset)
  return loadNullableString("lastStreakBreakDate",null)
})

// lastDailyCompleteDate auslesen von localStorage
const[lastDailyCompletedDate,setLastDailyCompletedDate]=useState<string|null>(() => {
return loadNullableString("lastDailyCompletedDate", null)
})
// claimedStreakMilestones auslesen von localStorage
const [claimedStreakMilestones, setClaimedStreakMilestones] = useState<number[]>(() => {
return loadNumberArray("claimedStreakMilestones",[])
}) // für die Rewards 7Tage,14Tage, etc..


// claimedLevelMilestones auslesen von localStorage
const [claimedLevelMilestones, setClaimedLevelMilestones] = useState<number[]>(() => {
return loadNumberArray("claimedLevelMilestones",[])
}) // für die Rewards der erreichten Level...

// isRunning auslesen von localStorage
const [isRunning, setIsRunning] = useState<boolean>(() => {
return loadBoolean("isRunning",false)
}) 

//Normale Time // time auslesen von localStorage
const [time, setTime] = useState<number>(() => {
return loadNumber("time",2700)
}) 


// normale ActiveQuest
const [activeQuest, setActiveQuest] =  useState<Quest | null>(null)
// activeQuest ID auslesen von localStorage
const [activeQuestId, setActiveQuestId] =useState<string |null>(() => { 
return loadNullableString("activeQuestId",null)
})



// quests auslesen von localStorage
const [quests, setQuests] = useState<Quest[]>(() =>{
return loadQuestArray("quests",[])
})

// hasQuestStarted auslesen von localStorage
const [hasQuestStarted, setHasQuestStarted] = useState<boolean>(() => {
return loadBoolean("hasQuestStarted",false)
}) 

// completedQuests auslesen von localStorage
const [completedQuests, setCompletedQuests] = useState<Quest[]>(() =>{ 
return loadQuestArray("completedQuests",[])
})


// new const sessionEndTime um die Zeit zu speichern beim reload + auslesen von localStorage
const [sessionEndTime, setSessionEndTime]=useState<number| null>(() => { 
return loadNullableNumber("sessionEndTime",null)
}) 

const [isTodaysSessionOverlayOpen, setIsTodaysSessionOverlayOpen] = useState(false)
const todaysDate = new Date().toDateString() 
const dailyRewardCollected = lastDailyRewardCollectedDate === todaysDate

// Bio auslesen von localStorage
const [profileBio, setProfileBio] = useState<string>(() => {
  return loadString("profileBio","What`s on your mind, Traveller?")
})


// OwnedItems auslesen von localstorage (ARRAY VERSION) // Was alles passiert: 1. Kein SavedOwnedItems = Defaults, 2. SavedOwnedItems vorhanden, aber kaputtes JSON = catch = defaults, 3. gültiges JSON, aber kein Array = Defaults. 4. Array,aber nicht nur Strings = Defaults. 5, Array und alle Elemente Strings = parsedOwnedItems benutzen.
const[ownedItems,setOwnedItems]=useState<string[]>(() => {
return loadStringArray("ownedItems",[
  "default_Avatar",
  "default_Title",
  "default_Banner"
])
})

// equippedAvatar auslesen von localStorage
const [equippedAvatar, setEquippedAvatar] = useState<string>(() => {
  return loadString("equippedAvatar","default_Avatar")
})
// equippedTitle auslesen von localStorage
const [equippedTitle, setEquippedTitle] = useState<string>(() => {
return loadString("equippedTitle","default_Title")
})

// equippedBanner auslesen von localstorage
const [equippedBanner, setEquippedBanner] = useState<string>(() => {
return loadString("equippedBanner","default_Banner")
})


const streakMilestones = [7, 14, 30] 
const claimableStreakMilestone = streakMilestones.find((milestone) => {
return currentStreak >= milestone &&
  !claimedStreakMilestones.includes(milestone)
})

let claimableStreakRewards = null
if(claimableStreakMilestone !== undefined){
claimableStreakRewards = calculateStreakRewards(claimableStreakMilestone, streakRewardMultiplikator)
}

const levelMilestones = [10,15,20,25,30,35,40,45,50]
const claimableLevelMilestone = levelMilestones.find((milestone) => {
  return currentLevel >= milestone &&!claimedLevelMilestones.includes(milestone)
})

let claimableLevelRewards = null
if(claimableLevelMilestone !==undefined) {
  claimableLevelRewards = calculateLevelRewards(claimableLevelMilestone)
}

  useEffect(() => {  //React-Hook damit App den Timer nicht mehrmals restartet im Background!
  if (isRunning) {  // Startet oder stoppt das Interval, wenn sich isRunning ändert.
    const interval = setInterval(() => {
      setTime(previousTime =>
  previousTime > 0 ? previousTime - 1 : 0) // wie die Zeit berechnet wird plus safety damit es nicht ins negative geht
    }, 1000)

    return () => {
      clearInterval(interval)
    }
  }
}, [isRunning])  // depency  // von welchen Werten dieser Effect abhängig ist und bei deren Änderung er erneut laufen soll“.

useEffect(() => {  // Damit Timer auch wirklich Stoppt und nicht durchgehend 0 spamt
  if (time === 0 ) 
    { setIsRunning(false) 
      setSessionEndTime(null)

    } 
  }, [time])  


useEffect (() => { // Überprüfung ob bei weekly Quest die Quest noch zu dieser Woche gehört (Plus die Rechnung dafür) 

function checkWeeklyQuestsForCurrentWeek() {


const todaysDay = new Date().getDay() 
const todayDate = new Date() 
const daysSinceMonday = todaysDay === 0 ? 6 : todaysDay - 1 
todayDate.setDate(todayDate.getDate() - daysSinceMonday) 
const weekStartDate = todayDate.toDateString()

const validWeekQuests = quests.filter(
(quest) => { if (quest.questType === "daily") {
  return true
  }
 if( quest.questType === "weekly" && quest.weekStartDate === weekStartDate) { 

  return true

}  else

  return false

} )

if (quests.length !== validWeekQuests.length){  // wenn die QuestListe unterschiedlich groß ist als die Valid Quest Liste wird die Liste akutalisert auf die Valid ONE
  setQuests(validWeekQuests)
}

}

checkWeeklyQuestsForCurrentWeek()

const interval = setInterval(() => {
checkWeeklyQuestsForCurrentWeek()
},1000 * 60 * 60)

return () => {
  clearInterval(interval)
}


  }, [quests])


useEffect (() => { // Beim Starten wird der Streak überprüft plus wird jede Stunde einmal geprüft.

  function checkCurrentStreakForCurrentDate() {

const todaysDate = new Date().toDateString()
  const yesterdayDate = new Date()

  yesterdayDate.setDate(yesterdayDate.getDate() - 1)
  const yesterdayDateString = yesterdayDate.toDateString()

if(
  lastDailyCompletedDate !== todaysDate &&
   lastDailyCompletedDate !== yesterdayDateString &&
    currentStreak > 0 
  ) {
setCurrentStreak(0)
setStreakBreakCount(previousCount  => previousCount  + 1)
setClaimedStreakMilestones([])
setLastStreakBreakDate(todaysDate)
} 

  }
 checkCurrentStreakForCurrentDate()

 const interval = setInterval(() => {
checkCurrentStreakForCurrentDate()
},1000 * 60 * 60)

return () => {
  clearInterval(interval)
}

},[lastDailyCompletedDate,currentStreak])


useEffect (() => {  // es wird überprüft ob der currentStreak der höchste der je erreicht wurde ist
  
  function checkCurrentStreak() {
    if(currentStreak > highestStreak) {
   setHighestStreak(currentStreak) 
   setStreakBreakCount(0)
  }
  }

checkCurrentStreak()

},[currentStreak, highestStreak])


useEffect (()=> {  // für den 6Monate Reset nach StreakBreak

  
  
function checkStreakBreakReset() {
if(lastStreakBreakDate === null) {
  return
}
 const streakBreakDate = new Date(lastStreakBreakDate)
streakBreakDate.setMonth(streakBreakDate.getMonth() + 6) // Datum das nach 6 Monaten des lastStreakBreakDates liegt!

const todayDate = new Date() 


 if(todayDate >= streakBreakDate) {
  setStreakBreakCount(0)

 }

}
checkStreakBreakReset()

const interval = setInterval(() => {
checkStreakBreakReset()
},1000 * 60 * 60 * 24) // Täglich!

return () => {
  clearInterval(interval)
}

},[lastStreakBreakDate])



useEffect (() => {

  function checkDailyQuestsForCurrentDay() {
const todayDate = new Date()
const todaysDate = todayDate.toDateString()

const validDailyQuests = quests.filter((quest)   => {
  
if (quest.questType === "weekly") {
  return true
}


if(quest.dailyQuestDate === todaysDate) {
return true
}
return false
})

if (quests.length !== validDailyQuests.length) {
  setQuests(validDailyQuests)

}
 }
checkDailyQuestsForCurrentDay()

const interval = setInterval(() => {
checkDailyQuestsForCurrentDay()
},1000 * 60 * 60)

return () => {
  clearInterval(interval)
}

},[quests])


function pauseTime(){
setIsRunning(false)
setSessionEndTime(null)
}

function resumeTime(){
setIsRunning(true)
setSessionEndTime(Date.now() + time * 1000) // QuestBoard weiß dann wann der timer enden soll.
setHasQuestStarted(true)  // wurde schon eine Quest gestartet
}




  function collectDailyReward() {

   if(lastDailyRewardCollectedDate !== todaysDate) {
    setTotalXP(totalXP + 25)
    setCoins(coins + 500)
    setGems(gems + 5)
  setLastDailyRewardCollectedDate(todaysDate)
   }
 }


 


function startCurrentQuest(questToStart: Quest) {
  setActiveQuest(questToStart)  // Quest merken
  setActiveQuestId(questToStart.id) // die ID der Quest merken
  setIsRunning(false)  // timer pausieren
  setCurrentPage("Todays Adventure") // Todays Adventure Anzeigen.
  setHasQuestStarted(false)  // wurde schon eine Quest gestartet

  if(questToStart.questType ==="daily"){
const newTime = questToStart.duration * 60  // richtige Dauer laden // richtiger Code ist : questToStart.duration * 60 
setTime(newTime)  // speichern der Dauer
  } else {
setTime(0) // Dauer erstmal auf 0 Setzen
setIsTodaysSessionOverlayOpen(true)
  }

}

function handleQuestDelete(questToDelete: Quest){
if (activeQuest !== null && activeQuest.id === questToDelete.id) {
  setActiveQuest(null) // aktive Quest wird gelöscht
  setActiveQuestId(null) // ID Wird mit gelöscht
  setIsRunning(false) // timer wird gestoppt
  setTime(0) // Timer wir resettet auf 00:00
  setHasQuestStarted(false) // Start-State resetet!
  
}
}

function handleChooseNextQuest(){  // kein Parameter, weil nichts übergeben werden muss. Wollen nur den Akutellen Zustand zurücksetzen
if(activeQuest !== null && activeQuest?.questType === "daily"){
  const todaysDate = new Date().toDateString()
  const yesterdayDate = new Date()

  

  yesterdayDate.setDate(yesterdayDate.getDate() - 1)
  const yesterdayDateString = yesterdayDate.toDateString()
   


  if (lastDailyCompletedDate === todaysDate) {
// nichts tun wenn last Completed heute ist

} else if (lastDailyCompletedDate === yesterdayDateString) { 
    setCurrentStreak(currentStreak +1)   // wenn der Daily gestern und heute gemacht wurden geht der Streak um einen hoch!
}

else { 
  setCurrentStreak(1)   // falls das nicht der Fall ist wird der Streak auf 1 zurückgesetzt!
} 

setLastDailyCompletedDate(todaysDate)  // Letzter Tag wo Daily completed wurde auf Heute setzen

const {xp: rewardXP , coins: rewardCoins , gems: rewardGems} = calculateRewardsFromQuest(activeQuest, currentLevel) 
  setTotalXP(totalXP + rewardXP)
  setCoins(coins + rewardCoins)
  setGems(gems + rewardGems)
setCompletedQuests([...completedQuests, activeQuest])
setQuests(
  quests.filter((quest) => quest.id !== activeQuest.id)  

  
)
} else {

const todaysDate = new Date().toDateString()
if(activeQuest !== null && todaysDate !== activeQuest.lastCountedDay){
 
  
    const updatedWeeklyProgressDays = (activeQuest.weeklyProgressDays ?? 0) + 1
    const updatedQuestDays = { 
  ...activeQuest,
  weeklyProgressDays : updatedWeeklyProgressDays,
  lastCountedDay : todaysDate
  
    }
  if (updatedWeeklyProgressDays === activeQuest.weeklyTargetDays) { 
    const {xp: rewardXP , coins: rewardCoins , gems: rewardGems} = calculateRewardsFromQuest(activeQuest, currentLevel) 
    setTotalXP(totalXP + rewardXP)
    setCoins(coins + rewardCoins)
    setGems(gems + rewardGems)
    setCompletedQuests([...completedQuests, updatedQuestDays])
setQuests(
  quests.filter((quest) => quest.id !== updatedQuestDays.id)
)
  }  else {
  setQuests(
    quests.map((quest) => {
     if (quest.id === activeQuest.id)
      return updatedQuestDays
      return quest
      })
  )
  
}
   } 


  }  

  setActiveQuest(null)
  setActiveQuestId(null) // ID Wird mit gelöscht
  setIsRunning(false)
  setTime(0)
  setHasQuestStarted(false)
  setCurrentPage("Quest Log")
}

function handleContinueTodaysSession(sessionDuration : number ) {
const newTime = sessionDuration * 60
setTime(newTime)
setIsTodaysSessionOverlayOpen(false)
} 

function handleBackTodaysSession(){
  setIsTodaysSessionOverlayOpen(false)
  setActiveQuest(null)
  setActiveQuestId(null) // ID Wird mit gelöscht
setCurrentPage("Quest Log")
setTime(0)
}


function claimStreakReward(milestone : number) {

  if(claimedStreakMilestones.includes(milestone)){   // wenn der Milestone schon geclaimed wurde
return
  } 

  if(currentStreak < milestone){
    return
  }

  const {xp: rewardXP , coins: rewardCoins , gems: rewardGems} = calculateStreakRewards(milestone, streakRewardMultiplikator)
    setTotalXP(totalXP + rewardXP)
    setCoins(coins + rewardCoins)
    setGems(gems + rewardGems)
setClaimedStreakMilestones([...claimedStreakMilestones, milestone])
}


function claimLevelReward(milestone : number){

if(claimedLevelMilestones.includes(milestone)){
  return 
} 

if (currentLevel < milestone ){
  return
}

const {coins: rewardCoins, gems: rewardGems} = calculateLevelRewards(milestone)
setCoins(coins + rewardCoins)
    setGems(gems + rewardGems)
    setClaimedLevelMilestones([...claimedLevelMilestones,milestone])
}

// für die StartPage. intro wird nur für die session angesehen sonst wird man zu Home geleitet.
function handleStartJourney(){
sessionStorage.setItem("introSeen","true")
setCurrentPage("Home")
}


// LOCALSTORAGE PART!

// Coins Speichern und Updaten
useEffect(() => {
  localStorage.setItem("coins",coins.toString())
}, [coins])


// Gems Speichern und Updaten
useEffect(() => {
  localStorage.setItem("gems",gems.toString())
}, [gems])


// totalXP Speichern und Updaten
useEffect(() => {
  localStorage.setItem("totalXP",totalXP.toString())
}, [totalXP])


// currentStreak speichern und updaten
useEffect(() => {
  localStorage.setItem("currentStreak",currentStreak.toString())
}, [currentStreak])

// streakBreakCount speichern und updaten
useEffect(() => {
  localStorage.setItem("streakBreakCount",streakBreakCount.toString())
}, [streakBreakCount])

// highestStreak speichern und updaten
useEffect(() => {
  localStorage.setItem("highestStreak",highestStreak.toString())
}, [highestStreak])


// lastStreakBreakDate speichern und updaten
useEffect(() =>{    
  if(lastStreakBreakDate === null){
    localStorage.removeItem("lastStreakBreakDate")
  } else {
localStorage.setItem("lastStreakBreakDate",lastStreakBreakDate)
  }
},[lastStreakBreakDate] )

// lastDailyCompletedDate speichern und updaten
useEffect(() =>{
if(lastDailyCompletedDate === null){
  localStorage.removeItem("lastDailyCompletedDate")
}else {
  localStorage.setItem("lastDailyCompletedDate",lastDailyCompletedDate)
}

},[lastDailyCompletedDate])

// lastDailyRewardCollectedDate speichern und updaten
useEffect(() => {
if(lastDailyRewardCollectedDate === null){
  localStorage.removeItem("lastDailyRewardCollectedDate")
}else {
  localStorage.setItem("lastDailyRewardCollectedDate",lastDailyRewardCollectedDate)
}


},[lastDailyRewardCollectedDate])


// profileBio speichern und updaten
useEffect(() => {
  localStorage.setItem("profileBio",profileBio)
},[profileBio])


//ownedItems speichern und updaten
useEffect(() => {
localStorage.setItem("ownedItems",
  JSON.stringify(ownedItems)
)
},[ownedItems])

// equippedAvatar speichern und updaten
useEffect(() => {
localStorage.setItem("equippedAvatar",equippedAvatar)
},[equippedAvatar])

// equippedTitle speichern und updaten
useEffect(() => {
  localStorage.setItem("equippedTitle",equippedTitle)
  
},[equippedTitle])

// equippedBanner speichern und updaten
useEffect(() => {
  localStorage.setItem("equippedBanner",equippedBanner)
},[equippedBanner])

// claimedStreakMilestones speichern und updaten
useEffect(() => {
localStorage.setItem("claimedStreakMilestones",
  JSON.stringify(claimedStreakMilestones)
)
},[claimedStreakMilestones])

// claimedLevelMilestones speichern und updaten
useEffect(() => {
localStorage.setItem("claimedLevelMilestones",
  JSON.stringify(claimedLevelMilestones)
)
},[claimedLevelMilestones])

// quests speichern und updaten
useEffect(() => {
  localStorage.setItem("quests",
    JSON.stringify(quests)
  )
},[quests])

// completedQuests speichern und updaten
useEffect(() => {
  localStorage.setItem("completedQuests",
    JSON.stringify(completedQuests)
  )
},[completedQuests])

// activeQuestId speichern und updaten
useEffect(() =>{
if(activeQuestId === null){
  localStorage.removeItem("activeQuestId")
}else {
  localStorage.setItem("activeQuestId",activeQuestId)
}

},[activeQuestId])

// ActiveQuest wird aus localStorage geldaen. Quests werden auch geladen. find findet die korrekt quest. und ActiveQuest wird wieder gesetzt
useEffect(() => {

if(activeQuestId === null){
  return
}

const foundActiveQuest = quests.find((quest) =>
  quest.id === activeQuestId
)

if(foundActiveQuest!== undefined){
  setActiveQuest(foundActiveQuest)
} else{
  setIsRunning(false)
  setTime(0)
  setHasQuestStarted(false)
  setSessionEndTime(null)
  setActiveQuest(null)
  setActiveQuestId(null)
}


}, [activeQuestId, quests])

// time speichern und updaten
useEffect(() =>{
localStorage.setItem("time",time.toString())
},[time])

// hasQuestStarted speichern und updaten
useEffect (() =>{
  localStorage.setItem("hasQuestStarted",hasQuestStarted.toString())
},[hasQuestStarted])


// isRunning speichern und updaten
useEffect(() => {
localStorage.setItem("isRunning",isRunning.toString())
},[isRunning])

// sessionEndTime speichern und updaten
useEffect(() => {
if(sessionEndTime === null){
  localStorage.removeItem("sessionEndTime")
}else {
  localStorage.setItem("sessionEndTime",sessionEndTime.toString())
}

},[sessionEndTime])

// Um bei längeren Reload time die zeit nicht zu verlieren.
useEffect(() => {
if(sessionEndTime !==null){
  const remainingTime = Math.ceil((sessionEndTime - Date.now()) / 1000)
if(remainingTime >0 ){
setTime(remainingTime)
} else {
  setTime(0)
  setIsRunning(false)
  setSessionEndTime(null)
}
}
},[sessionEndTime])

// currentPage speichern und updaten
useEffect(() => {
localStorage.setItem("currentPage",currentPage)
},[currentPage])



// UM Background für alle 4 Seiten zu gestalten brauchen wir extra Klassen um das Layout beizubehalten
let pageBackgroundClass = ""

if(currentPage === "Home"){
pageBackgroundClass = "homeBackground"

}else if(currentPage === "Todays Adventure"){
pageBackgroundClass = "adventureBackground"

}else if (currentPage === "Quest Log") {
pageBackgroundClass = "questLogBackground"

}else if (currentPage === "Character") {
  pageBackgroundClass = "characterBackground"
}



  return (

  currentPage === "StartPage"
? 

<StartPage
  onStartYourGameButtonClick={handleStartJourney}
  
  
  />
  :
  <>
 
 {/* Bedeutet das wenn currentPage === Home ist wird daraus app homeBackground Class, so kann man jede Page einzeln stylen */}
   <div className={`app ${pageBackgroundClass}`}>   {/* Sidebar */}
    
{/* Hier kommen die Ganzen Assets für die Hintergründe! */}
<div className="PageBackgroundLayer">

    {currentPage === "Home" && (
      <>
        <div className="HomeSunContainer">

            <img
                src={homeSunFill}
                className="HomeSunFill"
                alt=""
            />

            <img
                src={homeSunBorder}
                className="HomeSunBorder"
                alt=""
            />

        </div>

        <div className='HomeMountainContainer'>

         <img 
         src={HomeMountainLeft}
         className='HomeMountainLeft'
         alt="" 
         />

         <img 
         src={HomeMountainMiddle}
         className='HomeMountainMiddle' 
         alt="" 
         />

         <img 
         src={HomeMountainRight}
         className='HomeMountainRight' 
         alt="" 
         />

        </div>


        <div className='HomeCloudContainer'>

          <img 
         src={HomeCloudMiddle}
         className='HomeCloudMiddle'
         alt="" 
         />

         <img 
         src={HomeCloudRight}
         className='HomeCloudRight' 
         alt="" 
         />



        </div>
        </>
    )}

  {currentPage === "Todays Adventure" && (

    <>
        <div className="adventureSunContainer">

            <img
                src={adventureSunFill}
                className="adventureSunFill"
                alt=""
            />

            <img
                src={adventureSunBorder}
                className="adventureSunBorder"
                alt=""
            />

        </div>

          <div className='adventureMountainContainer'>

         <img 
         src={adventureMountainLeft}
         className='adventureMountainLeft'
         alt="" 
         />

         <img 
         src={adventureMountainRightFirst}
         className='adventureMountainRightFirst' 
         alt="" 
         />

         <img 
         src={adventureMountainRightSecond}
         className='adventureMountainRightSecond' 
         alt="" 
         />

          <img 
         src={adventureMountainRightBigOne}
         className='adventureMountainRightBigOne' 
         alt="" 
         />


        </div>


        <div className='adventureCloudContainer'>

          <img 
         src={adventureCloudLeft}
         className='adventureCloudLeft'
         alt="" 
         />

         <img 
         src={adventureCloudRightT}
         className='adventureCloudRightT' 
         alt="" 
         />

         <img 
         src={adventureCloudRightB}
         className='adventureCloudRightB' 
         alt="" 
         />



        </div>
        </>
    )}


      {currentPage === "Quest Log" && (
        <>
        <div className="questLogSunContainer">

             <img
                src={questLogSun}
                className="questLogSun"
                alt=""
            />

            </div>

              <div className='questMountainContainer'>

         <img 
         src={questMountainLeft}
         className='questMountainLeft'
         alt="" 
         />

         <img 
         src={questMountainRight}
         className='questMountainRight' 
         alt="" 
         />


        </div>


        <div className='questCloudContainer'>

          <img 
         src={questCloudLeftB}
         className='questCloudLeftB'
         alt="" 
         />

         <img 
         src={questCloudLeftT}
         className='questCloudLeftT' 
         alt="" 
         />

         <img 
         src={questCloudMiddle}
         className='questCloudMiddle' 
         alt="" 
         />

                  <img 
         src={questCloudRightB}
         className='questCloudRightB' 
         alt="" 
         />

          <img 
         src={questCloudRightT}
         className='questCloudRightT' 
         alt="" 
         />



        </div>


        </>
    )}


  {currentPage === "Character" && (
    <>
        <div className="characterSunContainer">

             <img
                src={characterSun}
                className="characterSun"
                alt=""
            />

             </div>

             <div className='characterMountainContainer'>

         <img 
         src={characterMountainLeft}
         className='characterMountainLeft'
         alt="" 
         />

         <img 
         src={characterMountainRightOne}
         className='characterMountainRightOne' 
         alt="" 
         />

                  <img 
         src={characterMountainRightTwo}
         className='characterMountainRightTwo' 
         alt="" 
         />


        </div>


        <div className='characterCloudContainer'>

          <img 
         src={characterCloudLeftB}
         className='characterCloudLeftB'
         alt="" 
         />

         <img 
         src={characterCloudLeftT}
         className='characterCloudLeftT' 
         alt="" 
         />

         <img 
         src={characterCloudMiddle}
         className='characterCloudMiddle' 
         alt="" 
         />

                  <img 
         src={characterCloudRightB}
         className='characterCloudRightB' 
         alt="" 
         />

          <img 
         src={characterCloudRightT}
         className='characterCloudRightT' 
         alt="" 
         />



        </div>

        </>
    )}








</div>



      <Sidebar
      currentPage={currentPage}   
        onPageChange={setCurrentPage}
      
    />
    



    <div className="main">    {/* Topbar */}
    <Topbar
    currentPage={currentPage} 
  onSettingsClick={() => setIsSettingsOpen(true)}
  coins={coins} 
  gems={gems}

  
    />

    <div className="pages"> {/* Pages */}

 {currentPage === "Home" && <HomePage
 equippedAvatar={equippedAvatar}
equippedTitle={equippedTitle}
equippedBanner={equippedBanner}
 profileBio={profileBio}
 currentLevel={currentLevel}
 remainingXP={remainingXP}
 XPNeededToLevelUP={XPNeededToLevelUP}
 currentStreak={currentStreak}
 quests={quests}
 completedQuests={completedQuests}
  coins={coins}
   gems={gems}
    dailyRewardCollected={dailyRewardCollected}
      onAdventureButtonClick={() => setCurrentPage("Todays Adventure")}
       onDailyRewardsButtonClick={collectDailyReward} />}


{currentPage === "Todays Adventure" && <TodaysAdventurePage 
isRunning={isRunning} 
time={time} 
onPauseButtonClick={pauseTime} 
onResumeButtonClick={resumeTime} 
onOpenQuestLogButtonClick={() => 
setCurrentPage("Quest Log")} 
activeQuest={activeQuest} 
hasQuestStarted={hasQuestStarted} 
onChooseNextQuestButtonClick={handleChooseNextQuest}
isTodaysSessionOverlayOpen={isTodaysSessionOverlayOpen}
onSessionContinue={handleContinueTodaysSession}
onSessionBack={handleBackTodaysSession}

 />}


 {currentPage === "Quest Log" && <QuestLogPage
  onReadyClick={startCurrentQuest}
   quests={quests}
    setQuests={setQuests} 
    onQuestDeleteClick={handleQuestDelete}
    />}
    


 {currentPage === "Character" && <CharacterPage
coins={coins}
gems={gems}
ownedItems={ownedItems}
currentLevel={currentLevel}
setCoins={setCoins}
setGems={setGems}
setOwnedItems={setOwnedItems}
equippedAvatar={equippedAvatar}
equippedTitle={equippedTitle}
equippedBanner={equippedBanner}
setEquippedAvatar={setEquippedAvatar}
setEquippedTitle={setEquippedTitle}
setEquippedBanner={setEquippedBanner}
profileBio={profileBio}
setProfileBio={setProfileBio}
 />}


<div className='Overlays'>
  {claimableStreakRewards !== null && claimableStreakMilestone !== undefined && <MilestoneStreakRewardOverlay 
  onClaimMilestoneRewardClick={claimStreakReward}
  milestone={claimableStreakMilestone}
coins={claimableStreakRewards.coins}
gems={claimableStreakRewards.gems}
xp={claimableStreakRewards.xp}
   
   /> }


   {claimableLevelRewards !== null && claimableLevelMilestone !== undefined && <MilestoneLevelRewardOverlay 
   onClaimLevelMilestoneRewardClick={claimLevelReward}
   milestone={claimableLevelMilestone}
   coins={claimableLevelRewards.coins}
   gems={claimableLevelRewards.gems}
   
   
   />}


</div>

</div>

   </div> 
     </div>
     
    </>
  )
}



export default App