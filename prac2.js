// add a number in front of array
let array = [2,344,5,6]
let newArr= []
let num=1
newArr[0]=num 
for (let i = 0; i<array.length; i++){
    newArr[i+1] = array[i] 
}
console.log(newArr)