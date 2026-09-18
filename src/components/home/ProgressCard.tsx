import "./ProgressCard.css";
import type { Quest } from "../../types/Quest";
import ProgressCardIMG from "../../assets/homePageAssets/ProgressCardIMG.svg"

type ProgressCardProps = {
weeklyQuests: Quest[]
dailyQuest: Quest | undefined
streakDays: number
questStatus: string

}

function ProgressCard(props: ProgressCardProps) {
    return (
        <div className="progress-card"> 

        <div className="ProgressCardContainer">
        <img
            src={ProgressCardIMG}
            className="ProgressCardBackPart"
            alt=""
        />

    </div>


    <div className="ProgressCardContent">

        <h1>Your Progress</h1>

        <div className="progress-item daily-quests">
            <h3>Daily Quests</h3>

            <div className="DailyQuestProgress">
                <p>{props.dailyQuest?.title}</p>
                <p>{props.questStatus}</p>
            </div>
        </div>


        <div className="progress-item weekly-goals">
            <h3>Weekly Goals</h3>

            <div className="WeeklyQuestProgress">
                {props.weeklyQuests.map((quest) => {
                    return (
                        <div className="weekly-quest-item" key={quest.id}>
                            <p>{quest.title}</p>
                            <p>
                                {quest.weeklyProgressDays} / {quest.weeklyTargetDays} Days
                            </p>
                        </div>
                    )
                })}
            </div>
        </div>


        <div className="progress-item streak">
            <h3>Streak</h3>
            <p className="progress-itemStreaks">{props.streakDays} Day(s)</p>
        </div>

    </div>

</div>
    )

}

    export default ProgressCard