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