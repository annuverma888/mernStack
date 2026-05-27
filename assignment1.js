// 1. WAP to print sum of even and odd numbers in specific range 

// function sumEven(num) {
//     let sumE = 0
//     for (num = 0; num <= 10; num += 2) {
//         sumE += num
//     }
//     console.log(`sum of even number: ${sumE}`)
// }
// function sumOdd(num) {
//     let sumO = 0
//     for (num = 1; num <= 10; num += 2) {
//         sumO += num
//     }
//     console.log(`aum of odd number: ${sumO}`)
// }
// sumEven()
// sumOdd()

// 2 .WAP to print a factorial of any specific number 

// function fact() {
//     var n=7
//     var f = 1
//     for (let i = n; i > 1; i--) {
//         f = f * i

//     }
//     console.log(`fact ${f}`)
// }
// fact()

// 3. WAP to check whether a perfect number or not

// function perfectNo(num){
//     sum=0
//     for(let i=1;i<=num/2;i++){
//         if(num%i==0){
//             sum+=i
//         }
//     }
//     if(sum==num){
//         console.log(` this number is a perfect square number `)
//     }
//     else{
//         console.log(`this is not a perfect square number`)
//     }
// }
// perfectNo(28)

// 4. WAP to check whether a number is prime or not 

// function primeNo(num){
//     var flag=false 
//     for(let i=2;i>=num/2;i++){
//         if(num%i==0){
//             flag=true
//             break
//         }
//     }
//     if(flag===false && num>=2){
//         console.log(`${num} is a prime no `)
//     }
//     else
//         console.log(`${num} is not  a prime no `)
// }
// primeNo(4)


// 5.  WAP to calculate the sum of even and odd digit of a specific number 

// function sumEvenOddDigit(num) {
//     var sumOdd = 0
//     var sumEven = 0
//     while (num != 0) {
//         let r = num % 10
//         if (r % 2 == 0) {
//             sumEven += r
//         }
//         else {
//             sumOdd += r
//         }
//         num = parseInt(num / 10)
//     }
//     console.log(`sum of odd digit = ${sumOdd}`)
//     console.log(`sum of even digit = ${sumEven}`)

// }
// sumEvenOddDigit(621627)


// 6 .WAP count even and odd digit of a no

// function countEvenOddDigit(num){
//     var countEven=0
//     var countOdd=0
//     while(num!=0){
//         let r=num%10
//         if(r%2==0){
//             countEven++
//         }else{
//             countOdd++
//         }
//         num=parseInt(num/10)
//     }
//     console.log(`sum of odd digit = ${countEven}`)
//     console.log(`sum of even digit = ${countOdd}`)

// }
// countEvenOddDigit(68493479)


// 7. WAP to reverse a number

// function reverseNum(num){
//     var rev=0
//     while(num!=0){
//         let r=num%10
//         rev=rev*10+r
//         num=parseInt(num/10)
//     }
//     console.log(`reverse number is : ${rev}`)
// }
// reverseNum(123)


// 8. WAP to check whether a neon number or not   9 sq 81 =>sum of 8+1 =9 

// function NEONnumber(num){
//     var numsq=num**2
//     var sum=0
//     while(numsq!=0){
//         let r=numsq%10
//         sum+=r
//         numsq=parseInt(numsq/10)
//     }
//     if(sum==num){
//         console.log(`${num} is a neon number `)
//     }
//     else{
//         console.log(`${num} is not a neon number `)
//     }

// }
// NEONnumber(19)

// 9. WAP to check whether a number armstrong (1,153,370,407,1634,54748)or not  
// 153= 1^3+5^3+3^3 = 153

// function armstrongNum(n){
//     var num=n
//     var sum=0
//     while(num!=0){
//         let r=num%10
//         sum=sum+r**3
//         num=parseInt(num/10)
//     }
//     if(sum==n)
//         console.log(`${n} is a armstrong number`)

//     else
//         console.log(`${n} is not a armstrong number`)

// }
// armstrongNum(341)


// 10. WAP to check whether a number is palindrome or not 

// function palindromeNum(num){
//     var n=num
//     var rev=0
//     while(num!=0){
//         let r=num%10
//         rev=rev*10+r
//         num=parseInt(num/10)
//     }
//     if (rev==n)
//         console.log(`${n} is a palindrome number `)
//     else
//         console.log(`${n} is not a palindrome number `)

// }
// palindromeNum(12321)

//11. WAP to check whether a magical number or not 

// function magicalNum(num){
//     var n=num
    
//     sum=0
//     while(num!=0){
//         let r=num%10
//         sum+=r
//         num=parseInt(num/10)

//     }
//     var rev=0
//     num=sum
//     while(num!=0){
//         let r=num%10
//         rev=rev*10+r
//         num=parseInt(num/10)

//     }
//     if(sum*rev===n)
//         console.log(`${n} is a magical number `)
//     else 
//         console.log(`${n} is not a magical number `)
// }
// magicalNum(1458)

//12 .WAP to print all perfect numbers(6,28,496,8128)

// function perfectNum(num){
//     var sum=0
//     for(let i=1;i<=num;i++){
//         if(num%i==0)
//             sum=sum+i

//     }
//     if(sum==num)
//         console.log(`${num} is a perfect number`)
//     else 
//         console.log(`${num} is not a perfect number`)
// }
// perfectNum(28)

// 13. WAP to print and count all palindrome no in range 

// function palindromeNum(){
    
//     var start=1
//     var end=200
//     var count=0
//     for(i=start;i<=end;i++){
//         var rev=0
//         let num=i
//         while(num!=0){
//             let r=num%10
//             rev=rev*10+r
//             num=parseInt(num/10)
//         }
//     if(rev===i){
//         console.log(`${i}`)
//         count++
//     } 
   
// } 
// console.log(`total palindrome number=${count}`)   
// } 
// palindromeNum()   


// 14.WAP to print and count all armstrong number (153,370,371,407)

function armstrongNum(){
    var start=1
    var end=200
    var sum=0
    var count=0
    for(i=start;i<=end;i++){
        let num=i
        while(num!=0){
        let r=num%10
        sum=sum+r**3
        num=parseInt(num/10)
    }

    
    
    if(sum===i){
        console.log(`${i}`)
        count++
    }
}
console.log (`total armstrong number ${count}`)
}
armstrongNum()



