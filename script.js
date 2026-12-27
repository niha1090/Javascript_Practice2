let a=8;
let b=9;
let c=15;
let d=20;



console.log("a + b = " +(a + b));
document.write("a + c =" +(a + c)+ "<br>");

console.log("a - c = " +(a - c));
document.write("a - b =" +(a - b)+ "<br>");

console.log("a * b = " +(a * b));
document.write("b * c =" +(b * c)+ "<br>");

console.log("b ** c = " +(b ** c));
document.write("c<sup>a</sup> =" +(c ** a)+ "<br>");

console.log("c/a = " +(c/a));
document.write("b/c =" +(b/c)+ "<br>");

console.log("d%b = " +(d%b));
document.write("d/c = " +(d/c)+  "<span style='margin-left:12px;'> Leftover part = </span>" +(d%c)+ "<br>");


b++
d++
console.log(++d-(--d))  //22-21=1
console.log(b)
console.log(c++)
console.log(++c)
console.log(d)   //21
console.log(--d)  //20


let e= 21;
let f= 26;
let g= 37;
let h= 25;
let i= 35;

console.log("e = " +(e=f));
console.log(e==f);
console.log("g = g + f = " +(g+=f));
console.log("f = f - h = " +(f-=h));
console.log("e = e * h = " +(e*=h));
console.log("e = e * h = " +(e*=h));
console.log("g = g / h = " +(g/=h));
console.log("f = f % g = " +(f%=g));
document.write("i = i<sup>a</sup> = " +(i**=a));
console.log(e==f);
