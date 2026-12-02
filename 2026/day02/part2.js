import * as fs from 'fs'
import {calculateTraveledDistance} from "./part1.js"

const input = fs.readFileSync(new URL('./input.txt', import.meta.url), 'utf8')
const characters = input.split("")

const pattern = ["r", "v", "b", "g", "y", "o"]

const test = () => {
    let characterMap = new Map()

    for (let i = 0; i < characters.length; i++){
        const character = characters[i]
        if(characterMap.has(character)){
            const occurences = characterMap.get(character)
            characterMap.set(character, occurences + 1)
        }
        else{
            characterMap.set(character, 1)
        }
    }

    return characterMap
}

const constructStringFromMap = (characterMap) => {
    let optimizedString = ""

    for (let i = 0; i < pattern.length; i++){
        if(characterMap.get(pattern[i])){
            optimizedString += pattern[i].repeat(characterMap.get(pattern[i]))
        }
    }

    return optimizedString
}

let program = (constructStringFromMap(test())).split("")

console.log(calculateTraveledDistance(program))