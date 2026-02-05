let array = [ 'a', '-2', 'd', '5', 'e' ]
let countNumber = 0
let countString = 0
for( let i = 0; i< array.length; i++){
    let char = array[i]
    if(!isNaN(char)){
        countNumber += Number(char)
    }
}
console.log("Tổng các ký tự số trong mảng là: " + countNumber)