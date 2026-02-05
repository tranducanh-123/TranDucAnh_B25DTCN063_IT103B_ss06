let firstArray = [ 1, -2, 5, -1, -9 ]
let secondArray = [ -1.1, 2.2, -2 ]
let countFirst = 0
let countSecond = 0
for( let i = 0; i < firstArray.length; i++){
    if(firstArray[i] < 0){
        countFirst++
    }
}
for( let j = 0; j < secondArray.length; j++){
    if(secondArray[j] < 0){
        countSecond++
    }
}
console.log("Số lượng số âm trong mảng đầu tiên là: " + countFirst)
console.log("Số lượng số âm trong mảng thứ hai là: " + countSecond)