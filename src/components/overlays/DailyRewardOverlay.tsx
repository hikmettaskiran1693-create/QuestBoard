import "./DailyRewardOverlay.css"
import { useState } from 'react'

// Banner und Dekoration
import titleBanner from "../../assets/dailyRewardsOverlayAssets/dailyRewardsOverlayTitleBanner.svg";
import titleStarLeft from "../../assets/dailyRewardsOverlayAssets/dailyRewardsOverlayTitleBannerStarLeft.svg";
import titleStarRight from "../../assets/dailyRewardsOverlayAssets/dailyRewardsOverlayTitleBannerStarRight.svg";
import dailyRewardsOverlayHeader2Underline from "../../assets/dailyRewardsOverlayAssets/dailyRewardsOverlayHeader2Underline.svg";
import rewardStarBottomLeft from "../../assets/dailyRewardsOverlayAssets/dailyRewardsOverlayRewardStarBtmLeft.svg";
import rewardStarTopRight from "../../assets/dailyRewardsOverlayAssets/dailyRewardsOverlayRewardStarTopRight.svg";

// Belohnungssymbole
import xpIcon from "../../assets/dailyRewardsOverlayAssets/dailyRewardsOverlayXP.svg";
import gemsIcon from "../../assets/dailyRewardsOverlayAssets/dailyRewardsOverlayGems.svg";
import coinsIcon from "../../assets/dailyRewardsOverlayAssets/dailyRewardsOverlayCoins.svg";

// Laternen
import lampLeftFirst from "../../assets/dailyRewardsOverlayAssets/dailyRewardOverlayLampLeftFirst.svg";
import lampLeftSecond from "../../assets/dailyRewardsOverlayAssets/dailyRewardOverlayLampLeftSecond.svg";
import lampRightFirst from "../../assets/dailyRewardsOverlayAssets/dailyRewardOverlayLampRightFirst.svg";
import lampRightSecond from "../../assets/dailyRewardsOverlayAssets/dailyRewardOverlayLampRightSecond.svg";

// Ornaments
import ornamentLeftTop from "../../assets/dailyRewardsOverlayAssets/dailyRewardOverlayOrnamentLeftTop.svg";
import ornamentRightTop from "../../assets/dailyRewardsOverlayAssets/dailyRewardOverlayOrnamentRightTop.svg";
import ornamentLeftBtm from "../../assets/dailyRewardsOverlayAssets/dailyRewardOverlayOrnamentLeftBtm.svg";
import ornamentRightBtm from "../../assets/dailyRewardsOverlayAssets/dailyRewardOverlayOrnamentRightBtm.svg";

type DailyRewardOverlayProps = {
    xp: number
    coins: number
    gems: number
    onCloseDailyRewardsOverlayClick: () => void

}


function DailyRewardOverlay (props: DailyRewardOverlayProps) {

// DailyRewardOverlay schließt boolean
const[isClosing, setIsClosing]=useState(false)


function handleClick() {
    setIsClosing(true)
}


return(
     <div className="DailyRewardsOverlayBackdrop">

        
            <div className={isClosing ? "DailyRewardsOverlay closing" : "DailyRewardsOverlay"}
             onAnimationEnd={(event) => {
        if (isClosing && event.target === event.currentTarget) {
            props.onCloseDailyRewardsOverlayClick();
        }
    }}>

                {/* Schwebendes Titelbanner */}
                <div className="DailyRewardsOverlayTitleBanner">
                    <img
                        src={titleBanner}
                        className="DailyRewardsTitleBannerImage"
                        alt=""
                    />

                    <img
                        src={titleStarLeft}
                        className="DailyRewardsTitleStarLeft"
                        alt=""
                    />

                    <h1>Daily Rewards</h1>

                    <img
                        src={titleStarRight}
                        className="DailyRewardsTitleStarRight"
                        alt=""
                    />
                </div>

                {/* Eckverzierungen */}
                <img
                    src={ornamentLeftTop}
                    className="DailyRewardsOrnament ornamentLeftTop"
                    alt=""
                  />

                <img
                    src={ornamentRightTop}
                    className="DailyRewardsOrnament ornamentRightTop"
                    alt=""
                  />

                 <img
                     src={ornamentLeftBtm}
                     className="DailyRewardsOrnament ornamentLeftBtm"
                     alt=""
                   />

                 <img
                     src={ornamentRightBtm}
                     className="DailyRewardsOrnament ornamentRightBtm"
                     alt=""
                   />
                {/* Begrüßung */}
                <div className="ClaimedMessageDailyReward">
                    <h2>Traveller</h2>

                    <img
                        src={dailyRewardsOverlayHeader2Underline}
                        className="DailyRewardsHeaderUnderline"
                        alt=""
                    />

                    <p>here is your daily dose of Adventure</p>
                </div>

                {/* Belohnungskarten */}
                <div className="DailyRewardsOverlaySlot">

                    <div className="DailyRewardsRewardCard">
                        <div className="DailyRewardsRewardIcon">
                            <img src={xpIcon} alt="XP" />
                        </div>
                        <div className="DailyRewardsRewardAmount xpAmount">
                            {props.xp}
                        </div>
                    </div>

                    <div className="DailyRewardsRewardCard">
                        <div className="DailyRewardsRewardIcon">
                            <img src={gemsIcon} alt="Gems" />
                        </div>
                        <div className="DailyRewardsRewardAmount gemsAmount">
                            {props.gems}
                        </div>
                    </div>

                    <div className="DailyRewardsRewardCard">
                        <div className="DailyRewardsRewardIcon">
                            <img src={coinsIcon} alt="Coins" />
                        </div>
                        <div className="DailyRewardsRewardAmount coinsAmount">
                            {props.coins}
                        </div>
                    </div>

                </div>

                {/* Dekorative Sterne */}
                <img
                    src={rewardStarBottomLeft}
                    className="DailyRewardsStarBottomLeft"
                    alt=""
                />

                <img
                    src={rewardStarTopRight}
                    className="DailyRewardsStarTopRight"
                    alt=""
                />

                {/* Partikel */}
                <span className="DailyRewardsParticle particle1"></span>
                <span className="DailyRewardsParticle particle2"></span>
                <span className="DailyRewardsParticle particle3"></span>
                <span className="DailyRewardsParticle particle4"></span>
                <span className="DailyRewardsParticle particle5"></span>
                <span className="DailyRewardsParticle particle6"></span>

                {/* Continue */}
                <button
                    className="closeDailyRewardsOverlayButton"
                    onClick={handleClick}
                >
                    CONTINUE
                </button>

                {/* Hängende Laternen */}
                <img
                    src={lampLeftFirst}
                    className="DailyRewardsLamp lampLeftFirst"
                    alt=""
                />

                <img
                    src={lampLeftSecond}
                    className="DailyRewardsLamp lampLeftSecond"
                    alt=""
                />

                <img
                    src={lampRightFirst}
                    className="DailyRewardsLamp lampRightFirst"
                    alt=""
                />

                <img
                    src={lampRightSecond}
                    className="DailyRewardsLamp lampRightSecond"
                    alt=""
                />

            </div>
        </div>
    )

}

export default DailyRewardOverlay
