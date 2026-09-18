//HOME SIDEBAR ASSETS//
import homeActiveSideScrollBorder from "../../assets/navigationAssets/homeActiveSideScrollBorder.svg"
import homeActiveSideScrollFill from "../../assets/navigationAssets/homeActiveSideScrollFill.svg"
import homeAdventureLogoButton from "../../assets/navigationAssets/homeAdventureLogoButton.svg"
import homeCharacterLogoButton from "../../assets/navigationAssets/homeCharacterLogoButton.svg"
import homeHomeLogoButton from "../../assets/navigationAssets/homeHomeLogoButton.svg"
import homeQuestLogoButton from "../../assets/navigationAssets/homeQuestLogoButton.svg"
import homeSidebarLog from "../../assets/navigationAssets/homeSidebarLog.svg"

//TODAYS ADVENTURE ASSETS//
import adventureActiveSideScrollBorder from "../../assets/navigationAssets/adventureActiveSideScrollBorder.svg"
import adventureActiveSideScrollFill from "../../assets/navigationAssets/adventureActiveSideScrollFill.svg"
import adventureAdventureLogoButton from "../../assets/navigationAssets/adventureAdventureLogoButton.svg"
import adventureCharacterLogoButton from "../../assets/navigationAssets/adventureCharacterLogoButton.svg"
import adventureHomeLogoButton from "../../assets/navigationAssets/adventureHomeLogoButton.svg"
import adventureQuestLogoButton from "../../assets/navigationAssets/adventureQuestLogoButton.svg"
import adventureSidebarLog from "../../assets/navigationAssets/adventureSidebarLog.svg"

//QUEST LOG ASSETS//
import questActiveSideScrollBorder from "../../assets/navigationAssets/questActiveSideScrollBorder.svg"
import questActiveSideScrollFill from "../../assets/navigationAssets/questActiveSideScrollFill.svg"
import questAdventureLogoButton from "../../assets/navigationAssets/questAdventureLogoButton.svg"
import questCharacterLogoButton from "../../assets/navigationAssets/questCharacterLogoButton.svg"
import questHomeLogoButton from "../../assets/navigationAssets/questHomeLogoButton.svg"
import questLogSidebarLog from "../../assets/navigationAssets/questLogSidebarLog.svg"
import questQuestLogoButton from "../../assets/navigationAssets/questQuestLogoButton.svg"

//CHARACTER ASSETS//
import characterActiveSideScrollBorder from "../../assets/navigationAssets/characterActiveSideScrollBorder.svg"
import characterActiveSideScrollFill from "../../assets/navigationAssets/characterActiveSideScrollFill.svg"
import characterAdventureLogoButton from "../../assets/navigationAssets/characterAdventureLogoButton.svg"
import characterCharacterLogoButton from "../../assets/navigationAssets/characterCharacterLogoButton.svg"
import characterHomeLogoButton from "../../assets/navigationAssets/characterHomeLogoButton.svg"
import characterQuestLogoButton from "../../assets/navigationAssets/characterQuestLogoButton.svg"
import characterSidebarLog from "../../assets/navigationAssets/characterSidebarLog.svg"


export const navigationThemes = {

Home: {
        activeSideScrollBorder: homeActiveSideScrollBorder,
        activeSideScrollFill: homeActiveSideScrollFill,

        homeLogoButton: homeHomeLogoButton,
        adventureLogoButton: homeAdventureLogoButton,
        questLogoButton: homeQuestLogoButton,
        characterLogoButton: homeCharacterLogoButton,

        sidebarLog: homeSidebarLog,

         gemBackground: "#464235",
         coinBackground: "#3A5A58",
         settingsBackground: "#78836C",
         settingsBorder: "#F2C56C"
},


 // Wegen leerzeichen muss man solche "Objekte" in "" setzen!
"Todays Adventure": {
        activeSideScrollBorder: adventureActiveSideScrollBorder,
        activeSideScrollFill: adventureActiveSideScrollFill,

        homeLogoButton: adventureHomeLogoButton,
        adventureLogoButton: adventureAdventureLogoButton,
        questLogoButton: adventureQuestLogoButton,
        characterLogoButton: adventureCharacterLogoButton,

        sidebarLog: adventureSidebarLog,

         gemBackground: "#83201B",
         coinBackground: "#E8A88C",
         settingsBackground: "#F2C56C",
         settingsBorder: "#F3C66B"
},

"Quest Log": {
        activeSideScrollBorder: questActiveSideScrollBorder,
        activeSideScrollFill: questActiveSideScrollFill,

        homeLogoButton: questHomeLogoButton,
        adventureLogoButton: questAdventureLogoButton,
        questLogoButton: questQuestLogoButton,
        characterLogoButton: questCharacterLogoButton,

        sidebarLog: questLogSidebarLog,

         gemBackground: "#302651",
         coinBackground: "#FAD161",
         settingsBackground: "#362148",
         settingsBorder: "#F2C56C"        

},

Character: {
        activeSideScrollBorder: characterActiveSideScrollBorder,
        activeSideScrollFill: characterActiveSideScrollFill,

        homeLogoButton: characterHomeLogoButton,
        adventureLogoButton: characterAdventureLogoButton,
        questLogoButton: characterQuestLogoButton,
        characterLogoButton: characterCharacterLogoButton,

        sidebarLog: characterSidebarLog,

         gemBackground: "#294A76",
         coinBackground: "#416189",
         settingsBackground: "#3D5B9F",
         settingsBorder: "#F2C56C"        

}


}

export type NavigationPage = keyof typeof navigationThemes