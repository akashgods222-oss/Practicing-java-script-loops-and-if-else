let shoppingCart= [
    {name:"Shoes", price:1200},
    {name:"socks", price:150},
    {name:"T-shirt", price:500}

];

let total=0;

for(let items of shoppingCart){
    total+=items.price;

    if(items.name === "Shoes"){
        console.log("shoes mill gaya:"+items.price);
    }
    
};
if(total > 1500){
console.log("Shoping Bill outof control:"+ total);
    } else {
        console.log("Shopping Bill is in control:"+ total);
}
