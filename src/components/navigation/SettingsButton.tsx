import "./SettingsButton.css"



type SettingsButtonProps = {
  icon: string
  onSettingsClick: () => void
  settingsBackground: string
}

function SettingsButton(props: SettingsButtonProps) {
  function handleClick() {
    props.onSettingsClick()
  }

  return (
    <button className="SettingsButton"
     onClick={handleClick}
     style={{
            backgroundColor: props.settingsBackground
        }}
     >
    
    <img src={props.icon} 
             className="setting-icon"
             alt="" 
             />
    </button>
  )
}

export default SettingsButton