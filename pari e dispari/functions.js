function generateNumber(){
    return Math.floor(Math.random()*5);
}
function result(numOne, numTwo){
    let sum = numOne + numTwo;
    let oddEven
    if(sum % 2 === 0){
        oddEven = "even";
    }else{
        oddEven = "odd"
    }
    return oddEven;
}