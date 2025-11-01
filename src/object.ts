
// function greet(user:{
//     name:string,
//     age:number
// }){
//     console.log("hello" +user.name +"your age is "+user.age)
// }
// greet({
//     name:"ayushi",
//     age:21
// })



function greet(user:{
    name:string,
    age:number
}){
    console.log("name is : "+user.name + "and age is : "+ user.age)
}
let user={
    name:"ayushi",
    age:21
}
greet(user)