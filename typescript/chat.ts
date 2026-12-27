// 1. type inference
/**
 * jab hum  koi type define nahi karte toa vo intialy hum ne jo value di hai vahi le leta hai 
 */
// let username = "Shruti"
// let age = 21
// let isStudent = true

//2. Type annotation
/**
 * it means ki hum uska aga type bata hai nahi tum string ho toa string raheo ga 
 */
// let username:string = "Shruti"
// let age : number = 21
// let boo :boolean = true

//_____________________________Task_____________________________________
//==========================================Tumhara mini practice========================

// let city = "Pune"; ==> string 
// let score = 85;==>number
// let isLoggedIn = false;==>boolean
// let data = null;==>it is one kind of type null but in detail aga dekhate hai 

//++++++++++++++++++++++++++Arrays & Tuples++++++++++++++++++++++++++++

// we store array in js  
//const student = ["aman" ,"neelam","Rahul"]

/**
 * But in typescript
 */
//1. Array Type Annotation
// const student:string[] = ["Rahul","priya","yemula"]
// const age:number[] =[23,45,34,5,6]
// const isActive:boolean[] = [true , false,true,false ]

// //Mixed values
// const data:(string|number)[] = ["shradha",45,"fdgsdfgsd"]
// ===========================================task==============================================
// const cities:string[] = ["Mumbai", "Pune"," Delhi"]
// const prices:number[] = [100,200,300];
// const results:boolean[] = [true,false ,true] 

//=====================================Object===========================================================//
// const user:{
//     name:string;
//     age:number;
//     course:string;
//     isEnrolled:boolean

// } = {
//     name:"shruti",
//     age:22,
//     course:"btech",
//     isEnrolled:true,
// }
//===============================Type Alias====================================================
// type Student = {
//     name:string;
//     price:number;
//     inStock:boolean;
// }

// const Student1 : Student={
//     name:"Shruti",
//     price:12,
//     inStock:true
// }
//================================Union Types==================================================
/**
 * Union ka matlab hai ek variable multiple possible types allow hogi hai 
 */
// let userid:string| number;
// userid  = "Shruti";
// userid = 45;

// let paymentStatus : "pending"|"success"|"failed"
// paymentStatus = "pending";
// paymentStatus = "failed";
// paymentStatus = "success";
//====================================Optional parameter==============================================

// type Student = {
//     name:string;
//     age:number;
//     email?:string;
// }
// const Student1={
//     name:"Shruti",
//     age:20,

// }
// const student2: Student = {
//     name: "Rahul",
//     age: 21,
//     email: "rahul@gmail.com"
// };//++++++++++++++++++++++++++++++++++++++++Task+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// type User = {
//     name : string;
//     age:number;
//     phone?:string;
// }
// const user1:User = {
//     name:"shruti",
//     age:21
// }
// const user2:User = {
//     name:"shraddha",
//     age:23,
//     phone:"445565654667"

// }
//=========================================Functions in TypeScript=============================================
//1. Parameter Types
// function add(a:number,b:number){
//     return a + b
// }
//2. Return Type
// function add(a:number,b:number): number {
//     return a + b;
// }
//3. void =>> function kuch return nahi karte hai 
// function greet(name:string):void{
//     console.log("Hello" + name);
// }
//===================================task=======================================================
// function calculateArea(length:number, width:number): number{
// return length * width
// }
// console.log(calculateArea(4,6));
//=================================Optional Parameters========================================================
// function introduce(name:string,age?:number):void{
//     console.log(name,age)
// }
// introduce("Shruti",35)
// introduce("papa")
// function introduce(name:string,age:number = 18):void{
//     console.log(name,age)
// }
// introduce("Shruti",35)
// introduce("papa")
//=======================================Arrow function ====================================================
// function multiply(a:number,b:number): number{
// return a * b
// }
// console.log(multiply(4,6))
// const multiply = (a:number,b:number): number => a * b ;
// console.log(multiply(4,6))
//========================================type vs interface ======================================================
// type User = {
//     name:string;
//     age:number;
// }
// interface product{
//     name:string;
//     price:number;
// }
// //interface  declaration mai kam atta hai or ye apne app hi  understand  kar leta hai kon se usko chaiyee
// interface Employee{
//     name:string;
//     salary:number;
//     isActive:boolean;
    
// }
// interface Manager extends Employee{
//     department:string
// }
// const manager:Manager = {
//  name:"Aran",
//  salary:5000,
//  isActive:true,
//  department:"IT"

// }
//========================================== Any or unknow ===========================================================
//any lagate  normal ye javascript ka tara behave karte hai toa hume isye dur hi rahne chaiye nahi tao devloper ki job is in risk 
// let data:any = "Hello";
// data = 100;
// data = true ;
// data.toUpperCase()//TS error nahi dega, runtime par error aa sakta hai

/** 
 * unknow koi bhi value ko bhi value assign kar sakte hai lekin iska type check kar lena use karne se phele 
 */
//example
// let value: unknown = "Typescript"
// if(typeof value === "string"){
//     console.log(value.toUpperCase());
// }
// typeof check ke baad Typescript samjha jata hai value string ha but is ko =======Type Narrowing ======== bolte hai

//============================================ never Type =================================================================
// ye normally kabhi complete nahi hota hai and jaise error throw karta hai ye infinite loop chayega  
// function throwError(message:string):never {
//     throw new Error(message);
// }
//========================================Type Assertion ===================================================
/**
 * Type assertion runtime per type check nahi karta hai 
 */
// let username:unknown = "Shruti";
// let length = (username as string).length
// console.log(length)
// as string Typescript ko bata hai hum is value ko string ke roop mai 
//====================================== Task: ==========================================
// let input :unknown = "Hello Typescript";
// let lengthe = (input as string).length
// console.log(lengthe)
//============================================== Intersection Types (&) ========================================================
/**
 * Multiple type ko combine karne ko bolta hai 
 */
// type person = {
//     name:string;
// }
// type Employee = {
//     salary :number;
// }

// type Staff = person & Employee;
// const staff : Staff = {
// name:"Shruti",
// salary:45678
// }
//============================================== key of ========================================================
// keyof kisi object type ki saari property keys ka union type bana deta hai 
// type User = {
//     name:string;
//     age:number;
//     email:string;
// }
// type UsersKeys = keyof User;
//============================================== Task =======================================================
// type Product = {
//     title:string;
//     price:number;
//     stock:boolean;
// };
// type ProductKeys = keyof Product;

// "title" | "price" | "stock"
// =============================================== typeof ======================================================
/**
 * typeof existing variable se uska Typescript derive karega 
 */
const product = {
    title:"Laptop",
    price: 50000
}
type product = typeof product
//================================================= task ==================================================
// const user = {
//     name:"Shruti",
//     age:20
// }
// type User = typeof user

//output dega 
// type User = {
//     name: string;
//     age: number;
// };
// ++++++++++++++++++++++++++++++++++++++++++++++++++++++ as Const===========================================
//as const mai value sirf readonly bana jata hai  
// const user = {
//     name: "Shruti",
//     age: 20
// } as const;

// user.name = "Priya"; // ❌ Error
// user.age = 21;       // ❌ Error