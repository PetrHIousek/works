



// 10.12.


let user = "Petr";
let age = 18;
let accountActive = true
let initialBalance = 5000
let transactions: number[] = [1500, -250, -400, 800]

function countAll(seznam: number[], cislo: number): number {
    let vysledek = initialBalance;
    for (cislo of seznam) {
        vysledek += cislo;
    }
    return vysledek;
}

function countonlyIFPositive(seznam: number[], cislo: number): number {
    let vysledek = 0;
    for (cislo of seznam) {
        if (cislo > 0) {
            vysledek += cislo;
        }
    }
    return vysledek;
}

function countonlyIFNegative(seznam: number[], cislo: number): number {
    let vysledek = 0;
    for (cislo of seznam) {
        if (cislo < 0) {
            vysledek -= cislo; // jinak by se expenses ukazovaly jako negativně
        }
    }
    return vysledek;
}


console.log("User:", user);
console.log("Age:", age);
console.log("Acoount active:", accountActive);
console.log("Initial balance:", initialBalance);
console.log("Transactions:", transactions);
console.log("Current balance:", countAll(transactions, initialBalance));
console.log("Total income:", countonlyIFPositive(transactions, 0));
console.log("Total expenses:", countonlyIFNegative(transactions, 0));





