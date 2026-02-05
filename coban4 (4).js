let array = [ 'c', '2', 'd', '3']
let count = 0
let cout = 0
for( let i = 0; i < array.length; i++){
    let char = array[i]
    if(!isNaN(char)){
        count++
    }
}
console.log("Số lượng ký tự số trong mảng là: " + count)
for( let i = 0; i < array.length; i++){
    let char = array[i]
    if(isNaN(char)){
        cout++
    }
}
console.log("Số lượng ký tự chữ trong mảng là: " + cout);
