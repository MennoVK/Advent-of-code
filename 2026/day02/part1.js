import * as fs from 'fs'
const input = fs.readFileSync(new URL('./input.txt', import.meta.url), 'utf8')
const program = input.split("")

const pattern = ["r", "o", "y", "g", "b", "v"]

export const calculateTraveledDistance = (input) => {
    let lastIndex = 0;
    let count = 0;

    for (let i = 0; i < input.length; i++){
        let distance = pattern.indexOf(input[i]) - lastIndex

        if(distance == 0){
            distance = 6;
        }
        if(distance < 0){
            distance = 6 + distance
        }

        count += distance
        lastIndex = pattern.indexOf(input[i])
    }
    return count
}

console.log(calculateTraveledDistance(program))