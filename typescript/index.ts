// type Product  = {
//     title :string,
//     description:string,
//     price:number 
// }

// function getDiscountedPrice(product:Product,discount: number):number{
// return product.price - (product.price * discount);
// }
// const sampleProduct = {
//     title:"Sample Product",
//     description:"This is a sample product",
//     price:200

// }
// console.log(getDiscountedPrice(sampleProduct,0.5))


/**
 * There is basic difference between type and type inference 
 * 
 * @type => it means that jab hum kudhe se type bata 
 * eg: let a:string; 
 * 
 * @inference => it means that when we are not giving any type it predict automatically or itself 
 * eg:let a = 20; so it predict it is number
 */


// let a:string;//=> type  and this is only known as annotations 
// let b = 20;// => inference 

/**
 * Now Any => we are not going to use in our project  because then it will behave
 * ex 
 */
// let product={
//   name:"Sample Product",
//   //description:" This is the sample of the product",
//   price:566
//  }

//  product.name.toLowerCase()
//  product.description.toLowerCase()
 // yaha error aya raha hai abhi agar aby use kiya toa tumhari job khatara mai hai ok fir bhi dekhe ga 
//  let product:any={
//   name:"Sample Product",
//   //description:" This is the sample of the product",
//   price:566
//  }

//  product.name.toLowerCase()
//  product.description.toLowerCase()


/**
 * arrays
 */
//let names = ["Shruti","Alice","Bob","Charlie"]
// ye mixed value ko stored 
// let items:  Array<string|number|boolean> = ["shruti",12,true,"four"];
// // array mai hum push karate hai
// items.push(44)
// items.push("shruti")

// let items : string[] | number[];
//  items= ["apple","banana"]
//  items = [45, 23 ]
 

 //but now we cannot store mixed in this 
 //items = ["apple",23] => this is wrong 

 /**
  * @tuples 
  */
//  let location: [number,number,string] = [67.785,-74.586,"shruti"];
//  //tuples ka indexes limited hi hote hai  agar use jada deline ki koshi karae ga toa banda bheje gi  

//  let user:[number,number] = [30,30]