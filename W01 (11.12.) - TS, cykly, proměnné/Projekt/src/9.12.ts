// 9.12.


// let i = ano();

// function ano() {
//    let i: number = 36;

//     return (i + 2);
// }

// console.log(i);


// function baf(x: number, y: number): void {
//     let vysledek = x + y
//     console.log(vysledek);
// }

// let a = 10;
// let b = 20;

// // baf(a, b);





// let cislo: number | null = null;

// cislo = 10;
// let cisloN = cislo ?? + 10;

// if (cislo != null) {
//     let x = cislo + 1;
//     console.log(x);
// } else {
//     if(cislo == null) {

    
//     let x = cislo + 5;
//     console.log(x);
//     }
// }


// let x  = 10;
// let y = (x > 5) ? 10 : 20;
// // let y: number;

// if (x>5) {
//     y = 10;
// } else {
//     y = 20
// }

// console.log(y);


// function add (x: number, y: number): number {
//     return x + y;
// }

// const add = (x: number, y: number): number => {
//     return x + y;
// }

// const subtract = (i: number, j: number): number => {
//     let vysledek = i-j;
//     return vysledek;
// }

// let vysledek = subtract(10, 4);

// console.log(vysledek);


function proved(akce: (x: number, y: number) => number) {
    let vysledek = akce(10, 20);
    return vysledek;
}

// let ano = proved(add);


// console.log(ano);




let seznam: number[] = [1, 2, 3, 4, 5];


for (let cislo of seznam) {
     console.log(cislo);
}

// function array_proved_akci_pro_kazdy_prvek (seznam: number[], akce: (item: number) => void) {
//     for (let item of seznam) {
//         akce(item);
//     }
// }

// function vypis(item: number): void {
//     console.log(item);
// }


// array_proved_akci_pro_kazdy_prvek(seznam, pricti10avypis);

// function pricti10avypis(item: number): void {
//     console.log(item + 10);

// }


// seznam.forEach(vypis);