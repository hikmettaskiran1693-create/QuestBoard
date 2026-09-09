import type { QuestType } from "./QuestType"



export type QuestDraft = {
  title: string
  location: string
  description: string
  difficulty: "easy" | "medium" | "hard"
  duration: number
  questType: QuestType
  weeklyTargetDays?: number
}



