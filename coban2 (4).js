let array = [1,2,3,4,5,6]
let max = array[0]
for( let i = 1; i < array.length; i++){
    if(array[i] > max){
        max = array[i]
    }
}
console.log("Số lớn nhất trong mảng là: " + max)
let positionMax = 0
for( let i = 1; i < array.length; i++){
    if(array[i] > array[positionMax]){
        positionMax = i
    }
}
console.log("Vị trí của số lớn nhất trong mảng là: " + positionMax)