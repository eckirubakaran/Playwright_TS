// Do While Loop Will execute It runs the body first, then checks the condition. If the condition is true, it repeats. If false, it stops.

let q: number = 0;
do{
console.log(q);
q++;
}while(q<=5);


console.log("*************** Exercise 2 ***************");

let w: number = 10;
do{
    console.log(w);
    w--;
}while(w>1);

console.log("*************** Exercise 3 ***************");

  let e = 20;
   do {
     console.log("Hi");
   } while (e < 10);
   console.log("End");

console.log("*************** Exercise 4 ***************");

let total2:number=0;

let r:number=1;

do{
    total2+=r;
    r++;
}while(r<=5);

console.log(total2);

console.log("*************** Exercise 5 ***************");

const page: string[] = ["Login", "Search", "Logout"];

let t:number=0;

const num11:number=page.length-1;

do{
    console.log(`${t} , ${page[t]}`)
    t++;
}while(t<=num11);



console.log("*************** Exercise 6 ***************");

   let n = 5;
   do {
     console.log(n);
     n--;
   } while (n > 5);   //5

console.log("*************** Exercise 7 ***************");

// Print Attempt 1, Attempt 2, Attempt 3 using do...while.

let u:number=1;

do{
    console.log(`Attempt ${u}`);
    u++;
}while(u<4);
