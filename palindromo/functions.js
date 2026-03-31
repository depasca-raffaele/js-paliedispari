function isPalindromo(stringa){
    let reverseIndex = stringa.length -1;
    let check = true;
    for(i = 0; i < stringa.length / 2 && check === true; i++){
        if(stringa.charAt(i) === stringa.charAt(reverseIndex)){
            reverseIndex--;
        }else{
            check = false;
        }
    }
    return check;
}

let frase = prompt("inserisci una parola");//richiedo la parola

if(isPalindromo(frase)===true){
    console.log("la parola è palindroma")
}else{
    console.log("la parola non è palindroma")
}