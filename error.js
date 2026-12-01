// let num=1234;
// let reverse=0;
// while(num>0){
//     let digit=num %10;
//     reverse=reverse*10+digit;
//    num= Math.floor(num/10);
// }
// console.log(reverse);

// let num=1221;
// let palin=num;
// let revers=0;
// while(num>0){
//     let digit=num%10;
//     revers=revers*10+digit;
//     num=Math.floor(num/10);
// }
// if(palin==revers){
//     console.log("palindrome");
// }
// else{
//     console.log("not ss");
// }

// let num =5;
// let fact=1;
// for(i=1;i<=num;i++){
//    fact=fact*i;
// }
// console.log(fact)

// let year=3069;
// if(year % 4==0){
//     console.log("leap year");
// }
// else{
//     console.log("not a leap year");
// }

// print 100 numbers
// for (i=1;i<=100;i++){
//     console.log(i);
// }

// even numbers


// for(i=1;i<=50;i++){
//   if  (i%2==0){
//     console.log(i)
//   }
// }

// let sum=0;
// for(i=1;i<100;i++){
//     if(i%2!==0){
//         // console.log(i);
// sum=sum+i;
//     }
    
// }
// console.log(sum);

//----------------------------- patern programs----------------------------------

// for(let i=1;i<=5;i++
// ){
//    let pattern=""
// for(let j=1;j<=i;j++){
//     pattern =pattern+"*"
// }
// console.log(pattern)
// }

// --------------digits----------------

// let num=1234;
// let dit=0;
// while(num>0){
//    num= Math.floor(num/10);
//    dit++

// }
// console.log(dit);

// let num=1234;
// let sum=0;
// while(num>0){
//     let digit=num%10;
//     sum=sum+digit;
//     num=Math.floor(num/10);
// }
// console.log(sum);

// let num=4;
// if(num*1&&7==7){
//     console.log("prime number");
// }
// else{
//     console.log("noo")
// }


// -------------------------prime number--------------------------

// let num=8;
// let enikai=0;
// for(let i=1;i<=num;i++){
//     if(num % i===0){
//         enikai++;
//     }
// }
//     if(enikai===2){
//         console.log("prime numbe");
//     }
//     else{
//         console.log("not a primre number");
//     }

// --------------------------prime numbers inside the 100

//  for (let num=1;num<=100;num++){
//     let count=0;
//     for (let i=1;i<=num;i++){
//         if(num%i==0){ 
//         count++
//         }
//     }
//     if(count==2){
//         console.log(num);
//     }
    
//  }

// --------------------arrray-------------------------

// ------------------largest array,smallest---------------------

// let numbers=[10,20,5,40];
// let large=0;
// for(let i=0;i<numbers.length;i++){
//     large=large+numbers[i]
// }
// console.log(large);

// -------------------averrage in array-------

// let num=[10,20,30,40];
// sum=0;
// for(let i=0;i<num.length;i++){
//     sum=sum+num[i];
// }
// average=sum/num.length;
// console.log(average);

// ------------------reverse--------------

// let num=[1,2,3,4];
// let sum=[];
// for(i=num.length-1;i>=0;i--){
//     sum.push(num[i]);
// }
// console.log(sum);

// ----------------remove duplicate elements------------

// let num=[1,2,3,1];
// let sum=[];
// for(let i=0;i<num.length;i++){
//     if(!sum.includes(num[i])){;
//     sum.push(num[i]);
// }
// }
// console.log(sum);

// --------------------find second largest number--------------

// let num=[10,20,30,40];
// let largest=0;
// let secondlarge=0;
// for(let i=0;i<num.length;i++){
//     if(num[i]>largest){
//         secondlarge=largest;
//         largest=num[i];
//     }
//     else if(num[i]>secondlarge&&num[i]<largest){
//         secondlarge=num[i];
//     }
// }
// console.log(secondlarge);

// ---------------how many even and odd-------------

// let num=[10,20,35,45,60,];
// let even=0;
// let odd=0;
// for(let i=0;i<num.length;i++){
//     if(num[i]%2===0){
//         even++
//     }
//     else{
//         odd++;
//     }
// }
// console.log("even number is"+even);
// console.log("odd number is"+odd)

// ---------------separate positive and negative----------------------

// let num=[1,2,-1,-2];
// let positive=[];
// let negative=[];
// for(let i=0;i<num.length;i++){
//     if(num[i]>=0){
//         positive++
//     }
//     else{
//         negative++
//     }
// }
// console.log(positive);
// console.log(negative);

// -------------find common elements-------------

// let a=[1,2,3,4];
// let b=[3,4,5,6];
// for(let i=0;i<a.length;i++){
//     for(let j=0;j<b.length;j++){
//         if(a[i]===b[j]){
//             console.log(a[i]);
//         }
//     }
// }

// ----------------strings and function--------------

// -----------------reverse string-------------

// let str="hello";
// let reverse="";
// for(let i=str.length-1;i>=0;i--){
// reverse=reverse+str[i];
// }
// console.log(reverse);

// --------------palindrome------------

// let str="mon";
// let reverse="";
// for(let i=str.length-1;i>=0;i--){
//     reverse=reverse+str[i]
// }
// if(str===reverse){
//     console.log("palindrome");
// }
// else{
//     console.log("not a palindrome");
// }

// ----------------number of vowels-----------

// let str="javascript";
// let count=0;
// for(let i=0;i<str.length;i++){
//     if(str[i]=="a"||
//         str[i]=="e"||
//         str[i]=="i"|| 
//         str[i]=="0"||

//         str[i]=="u")
//            {
//             count++;
//            }
    
// }
// console.log(count)

// -------------number of words----------

// let sen="i am a goodboy";
// let words=sen.split(" ");
// console.log(words.length);

// ------------------frequency of char-------------

// let str="hello"
// let free={};
// for(let i=0;i<str.length;i++){
//     let ch=str[i];
//     if(free[ch]){
//         free[ch]++
//     }
//     else{
//         free[ch]=1;
//     }
// }
// console.log(free);

// -----------remove the space--------------

// let str="i am the good boy";
// let result=" ";
// for(let i=0;i<str.length;i++){
//     if(str[i]!==" "){
//         result=result+str[i];
//     }
// }
// console.log(result);

// -------------------find the largest nuumber-------------------

// function large(a,b){
//     if(a>b){
//         console.log("a is big");
//     }
//     else{
//         console.log("b is big");
//     }
// }
// large(10,2);

// ------------------calculate the sum------------

// function sum(num){
//     let add=0;
//     for(i=0;i<num.length;i++){
//         add=add+num[i]
//     }
//     console.log(add);
// }
// sum([1,2,3,4]);

// ----------contains the given char----------------

// function str(word,char){
//     if(word.includes(char)){
//         console.log("character is found");
//     }
//     else{
//         console.log("charater is not found");
//     }
// }
// str("kavin","z");

// -----------even numbers in array------------

// function evennumber(numbers){
//     let even=[];
//     for(let i=0;i<numbers.length;i++){
//         if(numbers[i]%2===0){
//             even.push(numbers[i]);
//         }
//     }
//     console.log(even)
// }
// console.log(evennumber[10,23,20,43]);

// --------------advanced java script---------------

// ---------------clousre----------------

// function count(){
//     let count=0;
//     return function(){
//         count++;
//         console.log(count);
//     };
// }
// let result=count();
// result();
// result();
// result();
// result();

// -----------------------------set time out-------------

// setTimeout(() => {
//     console.log("kavin");
// },3000);

// ----------------set interval-----------

// setInterval(() => {
//     console.log("kavin");
// }, 10000);

// ------------------shallow copy---------------

// let student={
//     name:"kavin",
//     age:20,
//     adress:{
//         city:"chennai"
//     }
// };
// let person={...student};

// person.name="koulraj";
// person.adress.city="tuty";

// console.log(student);
// console.log(person);

// --------------deep copy----------------------

// let  student={
//     name:"vvigneash",
//     age:40,
//     adress:{
//         city:"selaiyur"
//     }
// }
// let father=structuredClone(student)

// father.name="bigdadday";
// father.adress.city="new york";

// console.log(student);
// console.log(father);

// --------call,apply,bind---------

// let student={
//     name:"randy",
//     age:45,
// }
// function wwe(city,country){
//     console.log("the star is"+this.name);
//     console.log("and his age is"+this.age);
//     console.log("he is from"+city);
//     console.log("he is belongs to"+country);
// }
// wwe.call(student,"los vegas","usa");
// wwe.apply(student,["los angels","usa"]);
// let wwf=wwe.bind(student,"los vegas","usa");
// wwf();

// ------------fillter----------

// let student=[
//     {name:"kavin",marks:85},
//     {name:"vignesh",marks:26},
//     {name:"nithin",marks:50},
//     {name:"jans",marks:100}
// ]
// let result=student.filter(function(students){
//     return students.marks>80;
// });
// console.log(result);

// -------------map---------------

// let student=[
//     {name:"kavin",marks:90},
//     {name:"randy",marks:0}
// ]
// let names=student.map(function(student){
//     return student.name;
// });
// console.log(names);

// ----------------reduce------------

// let shoping=[
//     {produt:"laptop",price:4000},
//     {produt:"mobile",price:9000}
// ]
// let total=shoping.reduce(function(sum,shoping){
//     return sum+shoping.price;
// },0);
// console.log(total);

// ------------json placeholder get-----------

// fetch("http://localhost:3000/students")
// .then(Response =>Response.json())
// .then(data=>{console.log(data)})

// ------------post-------------

// fetch("http://localhost:3000/students/Slhwpx0kPPg",{
//     method:"delete",
// })
// .then(Response=>Response.json)
// .then(data=>{
//     console.log(data);
// })

// -------------put-----------

// fetch("http://localhost:3000/students/2",{
//     method:"PATCH",

//     headers:{
//         "Content-type":"application/json"
//     },
//     body:JSON.stringify({
//         name:"kavin"

//     })
// })
// .then(Response=>Response.json)
// .then(data=>{
//     console.log(data)
// })

// --------------------promise----------

let kavin=new Promise((resolve,reject)=>{
    setTimeout(() => {
        resolve("promise executed succesfully")
    }, 2000);
})
kavin
.then((data)=>{
    console.log(data);
})
.catch((error)=>{
    console.log(error)
}
);


