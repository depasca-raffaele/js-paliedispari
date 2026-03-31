let choicePlayer = prompt("scegli pari o dispari");
let numPlayer = prompt("inserisci un numero tra 1 e 5");

if(choicePlayer === "pari" || choicePlayer === "dispari"){
    if(!isNaN(numPlayer)){
        let numCpu = generateNumber();
        if(result(numPlayer, numCpu) === "pari" && choicePlayer === "pari"){
            console.log("HAI VINTO!!!")
        }else if(result(numPlayer, numCpu) === "dispari" && choicePlayer === "dispari"){
            console.log("HAI VINTO!!!")
        }else{
            console.log("HAI PERSO!!!")
        }

    }
}