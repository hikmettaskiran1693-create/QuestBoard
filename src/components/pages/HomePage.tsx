import "./HomePage.css"
import ProfileOverview from "../home/ProfileOverview"
import ProgressCard from "../home/ProgressCard"
import AdventureButton from "../home/AdventureButton"
import DailyRewardsCard from "../home/DailyRewardsCard"
import type { Quest } from "../../types/Quest"

type HomePageProps = {
    
onAdventureButtonClick: () => void
onDailyRewardsButtonClick: () => void
coins: number
gems: number
dailyRewardCollected: boolean
completedQuests: Quest[]
quests: Quest[]
currentStreak : number
currentLevel: number
remainingXP: number
XPNeededToLevelUP: number
profileBio: string
equippedAvatar : string
equippedTitle: string
equippedBanner: string
  
}







function HomePage(props: HomePageProps) {

  const todaysDate = new Date().toDateString() // Das heutige Datum in String Format

const weeklyQuests = props.quests.filter((quest) => quest.questType ==="weekly")
const dailyQuest = props.quests.find((quest) => quest.questType === "daily")
const completedDailyQuest = props.completedQuests.find((quest) => quest.questType === "daily" && quest.dailyQuestDate === todaysDate) // prüft ob eine Quest Daily ist und noch das HeutigeDatum hat!
const dailyQuestToDisplay = dailyQuest ?? completedDailyQuest // nimm A wenn A nicht null/undefined ist sonst B
const dailyQuestStatus = dailyQuestToDisplay
? completedDailyQuest 
? "Completed" : 
"In Progress"
: "No Daily Quest"




return (
    <>

    <div className="HomePageParent">

      

<div className="ProfileOverviewParent-ProgressCardParent">
      <div className="ProfileOverviewParent">
    <ProfileOverview 
    equippedAvatar={props.equippedAvatar}
    equippedTitle={props.equippedTitle}
    equippedBanner={props.equippedBanner}
    profileBio={props.profileBio}
      avatar=""
      greetingText="Welcome back,"
      greetingName="Traveller!"
      title="Warrior of the Realm"
      bio="bio"
      currentLevel={props.currentLevel}
      remainingXP={props.remainingXP}
      XPNeededToLevelUP={props.XPNeededToLevelUP}
    />
    </div>
  <div className="ProgressCardParent">
  <ProgressCard
  questStatus={dailyQuestStatus}
  dailyQuest={dailyQuestToDisplay}
  weeklyQuests={weeklyQuests} 
  streakDays={props.currentStreak}

  />
  </div>
  </div>


  

<div className="AdventureButtonParent">
  <AdventureButton
  onAdventureButtonClick={props.onAdventureButtonClick}
  />
</div>

<div className="DailyRewardsParent">
  <DailyRewardsCard
  coins={props.coins} 
  gems={props.gems} 
  dailyRewardCollected={props.dailyRewardCollected}
  onDailyRewardsButtonClick={props.onDailyRewardsButtonClick}
  />
      </div>





</div>
</>

)

}


export default HomePage