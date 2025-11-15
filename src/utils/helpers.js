import { HORSE_NAMES } from '@/utils/horseList'
import { cloneDeep } from 'lodash'

const getRandomColor = () => {
  const min = 1 
  const max = 255 

  const r = Math.floor(Math.random() * (max - min) + min)
  const g = Math.floor(Math.random() * (max - min) + min)
  const b = Math.floor(Math.random() * (max - min) + min)

  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`
}
const getRoundTitle = (idx) => {
  switch (idx) {
    case 0:
      return '1st Lap'
    case 1:
      return '2nd Lap'
    case 2:
      return '3rd Lap'
    case 3:
    case 4:
    case 5:
      return `${idx + 1}th Lap`
    default:
      return 'Unknown Lap'
  }
}


export const selectRandomHorses = (HORSE_LIST) => {
  const shuffled = cloneDeep(HORSE_LIST).sort(() => 0.5 - Math.random())?.map((i, idx) => ({ ...i, position: idx + 1 }))
  return shuffled.slice(0, 10)
}

export const generateRandomHorses  = () => {
  return Array.from({ length: 20 }, (_, i) => ({
    id: i + 1,
    name: HORSE_NAMES[i],
    color: getRandomColor(),
    condition: Math.floor(Math.random() * 100) + 1,
  }))
}


export const generateRoundsOfProgram  = (HORSE_LIST) => {
  return Array.from({ length: 6 }, (_, i) => ({
    id: i + 1,
    title: getRoundTitle(i),
    distance: 1200 + (i * 200),
    isFinished: false,
    isActive: i === 0,
    horses: selectRandomHorses(HORSE_LIST)
  }))
}


export const calculateDuration = (distance, containerWidth, speed) => {
  if (speed <= 0) {
    throw new Error("Speed must be greater than zero.")
  }

  if (containerWidth <= 0) {
    throw new Error("Container width must be a positive value.")
  }
  const BASE_SCALE = 1000
  const scalingFactor = containerWidth / BASE_SCALE

  const rawDuration = (distance / speed) * scalingFactor

  return Math.round(rawDuration)
}

