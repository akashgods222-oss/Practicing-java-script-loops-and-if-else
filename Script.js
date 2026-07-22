let myExpenses = [
    { title: "Samosa", cash: 15 },
    { title: "Chai", cash: 20 },
    { title: "Bus Fare", cash: 10 }
];
for (let items of myExpenses) {
    if(items.title==="Chai") {
        console.log(items.cash);
    }
};
let monthlyList = [
    { title: "Gym Fee", cash: 1000 },
    { title: "Recharge", cash: 299 },
    { title: "Snacks", cash: 80 },
    { title: "Movie Ticket", cash: 250 }
];
let bigExpenses=0;
for(let items of monthlyList){
    if(items.cash>200) {
        bigExpenses++;
    
    }
}
    console.log(`200 se Bade kul ${bigExpenses} karche hai`);
