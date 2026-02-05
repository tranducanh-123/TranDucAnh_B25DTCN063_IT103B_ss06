let array = [1,22,12,8,7,9]
let count=0
let flag = 0
for(let i = 0; i< array.length; i++){
    if(array[i]  > 10){
        count++
        flag = 1
    }
}
if(flag == 1){
    console.log("Có " + count + " phần tử lớn hơn 10");
}else{
    console.log("Không có phần tử nào lớn hơn 10");
}
