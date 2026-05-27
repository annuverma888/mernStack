             /* add two number*/

var a = 10
var b = 20
var sum = a + b
console.log(a, "+", b, "=", sum)
console.log(a + "+" + b + "=" + sum)
console.log(`${a}
     +${b}
     ---------
     =${sum}`)

              /* calculate simple intetrset and emi */


var p = 645678
var r = 20.78
var t = 6
var si = p * r * t / 100
var total = si + p
var emi = total / (t * 12)
console.log(`principle amount      = ${p}`)
console.log(`rate of interest      = ${r}`)
console.log(`time(years)           = ${t}`)
console.log(`simple interst        = ${si.toFixed(2)}`)
console.log(`total                 = ${total}`)
console.log(`emi amount            = ${emi}`)



     
/* print area of circle */

var r=6
var area =3.14*r**2
console.log(`area of circle = ${area}`)

/*----------------area of rectangle----------------------*/

var l=45
var b=34
var area = l*b
console.log(` area of reactangle ${area}`)

/* -----------------area of cuboid --------------------*/

var l=45
var b=78
var h=78
var area =2*(l*b+b*h+h*l)
console.log(` area of cuboid  = ${area}`)

/*--------------area of square ---------------------*/

var a =5
area =a**2
console.log(`area of square ${area}`)

/*----------------area of right angle triangled----------------*/

var l=23
var b =78
area = (l*b)/2
console.log(` area of right angle triangle ${area}`)

/*---------------------swap to variable-----------------------*/

var a=2
var b=6
console.log(`before swapping =${a},${b}`)
c=a
a=b
b=c
console.log(`after  swapping =${a},${b}`)


  



