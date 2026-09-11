import type { Quest } from "../types/Quest"
// Kleine Hilfsfunktionen für die Speicherung der Werte um App.tsx übersichtlicher zu machen!

// 1. Hilfsfunktion 
// Aufbau: 1. Welchem localStorage-key soll sie laden?
//2. Welchem Fallback soll sie benutzen?
//3. Sie soll am ende String[] zurückgeben.
export function loadStringArray(
  key: string,
  fallback: string[]
): string[] {

  const savedValue = localStorage.getItem(key)

  if (savedValue !== null) {
    try {
      const parsedValue = JSON.parse(savedValue)

      if (Array.isArray(parsedValue)) {
        const allStrings = parsedValue.every((item) => {
          return typeof item === "string"
        })

        if (allStrings) {
          return parsedValue
        } else {
          return fallback
        }

      } else {
        return fallback
      }

    } catch {
      return fallback
    }
  }

  return fallback
}


// 2. Hilfsfunktion 
// Aufbau: 1. Welchem localStorage-key soll sie laden?
//2. Welchem Fallback soll sie benutzen?
//3. Sie soll am ende Number[] zurückgeben.

export function loadNumberArray(
    key: string,
    fallback: number[]
):number[] {

    const savedValue =localStorage.getItem(key)

    if(savedValue !== null){
        try{
            const parsedValue = JSON.parse(savedValue)

            if(Array.isArray(parsedValue)){
                const allNumbers =parsedValue.every((item) => {
                    return typeof item === "number"
             })
             if(allNumbers){
                return parsedValue
             }else {
                return fallback
             }
            } else{
                return fallback
            }
        } catch {
            return fallback
        }
    }
    return fallback
}

// 3. Hilfsfunktion 
// Aufbau: 1. Welchem localStorage-key soll sie laden?
//2. Welchem Fallback soll sie benutzen?
//3. Sie soll am ende Number zurückgeben.

// INFO: Number() gibt bei ungültigem Wrt NaN zurück. es reicht also nur Number.isFinite()prüfen!


export function loadNumber(
  key: string,
  fallback: number
): number {

  const savedValue = localStorage.getItem(key)

  if (savedValue !== null) {
    const parsedNumber = Number(savedValue)

    if (Number.isFinite(parsedNumber)) {
      return parsedNumber
    } else {
      return fallback
    }
  }

  return fallback
}

// 4. Hilfsfunktion 
// Aufbau: 1. Welchem localStorage-key soll sie laden?
//2. Welchem Fallback soll sie benutzen?
//3. Sie soll am ende String zurückgeben.

// gespeicherter String vorhanden = savedValue zurückgeben. nicht gespeichert? = fallback zurückgeben

export function loadString(
    key: string,
    fallback: string
): string{

    const savedValue = localStorage.getItem(key)

    if(savedValue !==null){
       return savedValue
    } else {
        return fallback
    }
}


// 4/5 Hilfsfunktion für bestimmten String (currentPages)
export function loadAllowedString(
    key: string,
    fallback: string,
    allowedValues: string[]
): string{

    const savedValue = loadString(key, fallback)

    if(allowedValues.includes(savedValue)){
       return savedValue
    } else {
        return fallback
    }
}


// 5. Hilfsfunktion 
// Aufbau: 1. Welchem localStorage-key soll sie laden?
//2. Welchem Fallback soll sie benutzen?
//3. Sie soll am ende loadlNullableString() zurückgeben. (wo null ein sinvoller Zustand ist)
// falls nicht gespeichert = null. falls nicht gespeichert und anderer key : fallback
export function loadNullableString(
    key: string,
    fallback: string | null
): string | null{

    const savedValue = localStorage.getItem(key)

    if(savedValue !== null){
        return savedValue
    } else  {
        return fallback
    } 
}


//// 6. Hilfsfunktion 
// Aufbau: 1. Welchem localStorage-key soll sie laden?
//2. Welchem Fallback soll sie benutzen?
//3. Sie soll am ende loadQuestArray() zurückgeben. // schwierigste Helper. (weil: nicht nur ist es ein Array? sondern auch:
// Sieht jedes Element wirklich wie eine gültige Quest aus?)
// LocalStorage-Wert vorhanden? JSON.parse klappt? Ist es ein Array? besteht das Array nur aus Objekten? Ja: zurückgeben. Sonst: Fallback
export function loadQuestArray(
  key: string,
  fallback: Quest[]
): Quest[] {

  const savedQuest = localStorage.getItem(key)

  if (savedQuest !== null) {
    try {
      const parsedQuest = JSON.parse(savedQuest)

      if (Array.isArray(parsedQuest)) {

        const allQuestsAreValid = parsedQuest.every((item) => {
            const basicFieldsValid = (typeof item === "object" &&
            item !== null &&
            !Array.isArray(item) &&
            typeof item.id === "string"&&
            typeof item.title === "string"&&
            typeof item.location === "string"&&
            typeof item.description === "string"&&
            typeof item.duration === "number"&&

            (item.difficulty === "easy" ||
            item.difficulty === "medium" ||
            item.difficulty === "hard")&&

           (item.questType === "daily" ||
           item.questType === "weekly") 
        )

            if(!basicFieldsValid){
          return false
        }
          if(item.questType ==="daily"){
            return typeof item.dailyQuestDate ==="string"

          }
        

          if(item.questType ==="weekly"){
            return typeof item.weeklyTargetDays ==="number"  &&
            typeof item.weeklyProgressDays === "number"&&
            typeof item.weekStartDate ==="string" &&

            (
                item.lastCountedDay === undefined 
            || typeof item.lastCountedDay ==="string"
        )
          }
return false

        })

        if (allQuestsAreValid) {
          return parsedQuest
        } else {
          return fallback
        }

      } else {
        return fallback
      }

    } catch {
      return fallback
    }
  }

  return fallback
}

//// 7. Hilfsfunktion 
// Aufbau: 1. Welchem localStorage-key soll sie laden?
//2. Welchem Fallback soll sie benutzen?
//3. Sie soll am ende loadBoolean() zurückgeben.

export function loadBoolean(
  key: string,
  fallback: boolean
): boolean { 

const savedValue = localStorage.getItem(key)

if(savedValue === "true"){
    return true
} else if(savedValue === "false"){
    return false
} else {
    return fallback
}


}

//// 8. Hilfsfunktion 
// Aufbau: 1. Welchem localStorage-key soll sie laden?
//2. Welchem Fallback soll sie benutzen?
//3. Sie soll am ende loadNullableNumber() zurückgeben.

export function loadNullableNumber(
    key: string,
    fallback: number| null
): number| null {

    const savedValue = localStorage.getItem(key)

 if (savedValue !== null) {
    const parsedNumber = Number(savedValue)

    if (Number.isFinite(parsedNumber)) {
      return parsedNumber
    } else {
      return fallback
    }
  }

  return fallback
}






// der originale LocalStorage Code von ownedItems bevor ich die hilfsfunktionen gebaut habe
// um es einfacher zu machen.

/*
// OwnedItems auslesen von localstorage (ARRAY VERSION) // Was alles passiert: 1. Kein SavedOwnedItems = Defaults, 2. SavedOwnedItems vorhanden, aber kaputtes JSON = catch = defaults, 3. gültiges JSON, aber kein Array = Defaults. 4. Array,aber nicht nur Strings = Defaults. 5, Array und alle Elemente Strings = parsedOwnedItems benutzen.
const[ownedItems,setOwnedItems]=useState<string[]>(() => {
  const savedOwnedItems = localStorage.getItem("ownedItems")

  if(savedOwnedItems !== null){
    try{ // Klappt = Array Laden
      const parsedOwnedItems = JSON.parse(savedOwnedItems)
    
  if(Array.isArray(parsedOwnedItems)){
    const allStrings = parsedOwnedItems.every((ownedItems) => {
    return typeof ownedItems === "string"
  })
  if(allStrings){
return parsedOwnedItems
  } else {
    return [ // auch FallBack = klappt nicht = default Items zeigen // bei allStrings === false

  "default_Avatar",
  "default_Title",
  "default_Banner"
    ]
  }
  
  } else {
    return [ // die normalen StartWerte  // auch FallBack = klappt nicht = default Items zeigen
  "default_Avatar",
  "default_Title",
  "default_Banner"
    ]
  }
 } catch {  // FallBack = Fehler = Default Laden
  return [
  "default_Avatar",
  "default_Title",
  "default_Banner"
    ]

  }
} else { 
    return [ // auch FallBack = klappt nicht = default Items zeigen // bei === null

  "default_Avatar",
  "default_Title",
  "default_Banner"
    ]
  }
})

*/