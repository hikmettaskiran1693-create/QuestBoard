import "./QuestReadyButton.css"
import questReadyButton from "../../assets/questLogPageAssets/questReadyButton.svg"

import questFirstStarHangerBtm from "../../assets/questLogPageAssets/questFirstStarHangerBtm.svg"
import questFirstStarHangerTop from "../../assets/questLogPageAssets/questFirstStarHangerTop.svg"

import questSecondStarHangerBtm from "../../assets/questLogPageAssets/questSecondStarHangerBtm.svg"
import questSecondStarHangerTop from "../../assets/questLogPageAssets/questSecondStarHangerTop.svg"

import questThirdStarHangerBtm from "../../assets/questLogPageAssets/questThirdStarHangerBtm.svg"
import questThirdStarHangerTop from "../../assets/questLogPageAssets/questThirdStarHangerTop.svg"

import questFourthStarHangerBtm from "../../assets/questLogPageAssets/questFourthStarHangerBtm.svg"
import questFourthStarHangerTop from "../../assets/questLogPageAssets/questFourthStarHangerTop.svg"

type QuestReadyButtonProps = {
onReadyClick: () => void 


}




function QuestReadyButton(props: QuestReadyButtonProps) {

function handleReadyClick(){
    props.onReadyClick()
}



return(
<>



  <div className="readyButtonWrapper">

    <button
      className="readyButton"
      onClick={handleReadyClick}
    >
      <img
        className="questReadyButton"
        src={questReadyButton}
        alt=""
      />

      <p>Ready?</p>
    </button>


{/* Der erste Stern */}
    <div className="firstStarHanger">
  <img
    className="firstStarHangerTop"
    src={questFirstStarHangerTop}
    alt=""
  />

  <img
    className="firstStarHangerBtm"
    src={questFirstStarHangerBtm}
    alt=""
  />
</div>

{/* der zweite Stern */}
 <div className="secondStarHanger">
  <img
    className="secondStarHangerTop"
    src={questSecondStarHangerTop}
    alt=""
  />

  <img
    className="secondStarHangerBtm"
    src={questSecondStarHangerBtm}
    alt=""
  />
</div>

{/* der dritte Stern */}
 <div className="thirdStarHanger">
  <img
    className="thirdStarHangerTop"
    src={questThirdStarHangerTop}
    alt=""
  />

  <img
    className="thirdStarHangerBtm"
    src={questThirdStarHangerBtm}
    alt=""
  />
</div>

{/* der vierte Stern */}
 <div className="fourthStarHanger">
  <img
    className="fourthStarHangerTop"
    src={questFourthStarHangerTop}
    alt=""
  />

  <img
    className="fourthStarHangerBtm"
    src={questFourthStarHangerBtm}
    alt=""
  />
</div>

  </div>



</>
)

}

export default QuestReadyButton