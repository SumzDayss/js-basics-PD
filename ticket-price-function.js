
function printTicketPrice(visitorAge,isStudent){

if(visitorAge < 6){
    console.log("Ieeja ir bezmaksas!")
}else if(isStudent == true){
    console.log("Biļetes cena ir 5 EUR ")
}else{
    console.log("Biļetes cena ir 10 EUR ")
}

}
printTicketPrice(12,Boolean(true))
printTicketPrice(35,Boolean(0))
