let inventory = [
    {Name:"GPU",category:"Electric",price:1500,inStorage:10},
    {Name:"CPU",category:"Electric",price:500,inStorage:30},
    {Name:"PSU",category:"Electric",price:200,inStorage:29},
    {Name:"Kurpes",category:"Clothes",price:150,inStorage:55},
    {Name:"Mētelis",category:"Clothes",price:70,inStorage:20},
]
for (let i = 0; i < inventory.length; i++) {
    if (inventory[i].category == "Electric") {
        console.log(inventory[i].Name);
    }
}



let PriceKopā = 0;
for(let i = 0; i < inventory.length; i++) {
    PriceKopā += inventory[i].price * inventory[i].inStorage;
}
console.log("Kopā preces cenas: ", PriceKopā);

for(let i = 0; i < inventory.length; i++){
    if(inventory[i].type === ""){
        console.log("preces kopējā cena: " + inventory[i].price)
    }
}


















