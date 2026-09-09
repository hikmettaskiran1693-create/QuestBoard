import type { QuestType } from "./QuestType"

export type  Quest = {
id: string
title: string
location: string
description: string
difficulty: "easy" | "medium" | "hard"
duration: number
questType: QuestType
weeklyTargetDays?: number  // das ? steht dafür, dass dieses Feld optional ist. Somit braucht DAILYQUEST dieses Feld nicht berücksichtigen!
weeklyProgressDays?: number // wieviele Tage hat der User geschafft bis jetzt
lastCountedDay?: string  // wann war der letzte Tag, wo der User den Timer gestartet hat bzw. +1 gesetzt wurde (ProgressCard)
weekStartDate?: string // Der Anfang der Woche für die WeeklyQuest Speicher GRENZE
dailyQuestDate?:string // merkt sich zu welchem KalenderTag Daily Quest gehört
}

