// var a=[12,3,43,45,6,7,67,8,5,6,4,5,3,6,7,8,4]
// var primeCount=0
// var nonPrimeCount=0
// for(let num of a ){
//     let falg=0
//     for (let i=2; i<=num*0.5;i++){
//         if(num%i==0){
//             flag=true
//             break
//         }
//     }
//     if(flag==false&& num>=2)
//         primeCount++
//     else
//         nonPrimeCount++
// }
// console.log(`Total Prime Number =${primeCount}`)
// console.log(`Total non Prime Number =${nonPrimeCount}`)



// var a=[10,20,30,40,50,60,70]
// console.log(a[0])
// console.log(a[1])

//array application:-  collection of items like collection of products,blogs,categories etc.

//------------------1st type to create an array using array literal style-------------------

// var a = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
// console.log(a)
// console.log(a.length)
// a[100] = 1000
// console.log(a)
// console.log(a.length)

//-------------------2nd type to create an array using empty array-------------------------

// var a=[]
// a[0]=10
// a[1]=20
// a[2]=30
// a[3]=40
// console.log(a)

//--------------------3rd type:array constructor--------------------------------------------

// var a =Array(10,20,30,40,50,60,70,80,90,100)
// console.log(a)
// console.log(a.length)

// var a=Array(10,20)
// console.log(a.length)

// var a=Array(10)
// console.log(a)
// console.log(a.length)


//------------------------4th type : empty array constructor------------------------

// var a=Array()
// a[0]=10
// a[1]=20
// a[2]=30
// a[3]=40
// a[4]=50
// console.log(a)

//var a=[10,20,30,40,50,60,70,80,90,100]

//---------accessing array element using normal for loop

// for(let i=0;i<a.length;i++){
//     console.log(a[i])
// }

//---------accessing array element using  while loop

// let i=0
// while(i<a.length){
//     console.log(a[i])
//     i++
// }

//---------accessing array element using do while  loop

// let i=0
// do{
//     console.log(a[i])
//     i++
// }while(i<a.length)

//---------accessing array element using for in  loop

// for (let i in a){
//     console.log(a[i])
// }


//---------accessing array element using normal for of loop

// for (let i of a){
//     console.log(i)
// }

//----------------------WAP to calculate sum of array elements --------------------------

// var a=[10,20,30,40,50,60,70]
// var sum=0
// for(i=0;i<a.length;i++){
//     sum=sum+i
// }
//     console.log(`sum of array elements ${sum}`)


// var a=[10,20,30,40,50,60,70]
// var sum=0
// for(let i of a){
//     sum=sum+i
// }
// console.log(`sum of array elements ${sum}`)


//---------------------WAP to calculate sum of even and odd elements of an array ---------------
//---------------------WAP to count even and odd elements of array ----------------------------