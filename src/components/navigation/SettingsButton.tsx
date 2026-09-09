import "./SettingsButton.css"



type SettingsButtonProps = {
  onSettingsClick: () => void
}

function SettingsButton(props: SettingsButtonProps) {
  function handleClick() {
    props.onSettingsClick()
  }

  return (
    <button className="SettingsButton" onClick={handleClick}>
      Settings
    </button>
  )
}

export default SettingsButton