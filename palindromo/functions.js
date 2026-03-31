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