let arrayName = ["Quý, Nam, Lan, Hùng, Nam"]
let newArray = arrayName[0].split(", ")
console.log(newArray)
let reversedArray = newArray.reverse()
console.log(reversedArray)
let findName = reversedArray.indexOf("Lan")
if(findName !== -1){
    console.log("Tên Lan tồn tại trong mảng");
}else{
    console.log("Tên Lan không tồn tại trong mảng");
}
let firstName = reversedArray.indexOf("Nam")
console.log("Vị trí đầu tiên của tên Nam trong mảng là: " + firstName);
let price = [100, 200, 300, 400]
for(let value of price){
    console.log("Giá trị của từng phần tử là: ", value);
}
for(let position in price){
    console.log("Vị trí của từng phần tử là: ",position);
}
let sum=0
for(let i=0; i<price.length;i++){
    if( i % 2 == 0){
        sum += price[i]
    }
}
console.log("Tổng các phần tử ở vị trí chẵn là: ",sum);
