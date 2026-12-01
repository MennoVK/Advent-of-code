import * as fs from 'fs'
const input = fs.readFileSync(new URL('./input.txt', import.meta.url), 'utf8')
const lines = input.split(/\r?\n/)

const createMap = () => {
    const numberMap = new Map()
    
    for(let i = 0; i < lines.length; i++){
        const stringNumber = lines[i]
        const number = +stringNumber

        if(numberMap.has(number)){
            const occurences = numberMap.get(number)
            numberMap.set(number, occurences + 1)
        }
        else{
            numberMap.set(number, 1)
        }
    }
    
    return numberMap
}

const multiplyTopThreeOccurences = (numberMap) => {
    const numberArray = Array.from(numberMap).sort((a, b) => a[1] - b[1])

    let count = 1
    for(let i = 0; i < 3; i++){
        count *= numberArray[i][0]
    }

    return count
}

console.log(multiplyTopThreeOccurences(createMap()))