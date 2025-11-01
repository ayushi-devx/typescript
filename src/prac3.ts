
// interface User{
//     name:string,
//     age:number,
//     address:{
//         city:string,
//         country:string,
//         code:number
//     }
// }


// let user={
//     name:"ayushi",
//     age:21,
//     address:{
//         city:"sre",
//         country:"india",
//         code:12345
//     }
// }
// 








// interface Address{
//     city:string,
//         country:string,
//         code:number

// }
// interface User{
//      name:string,
//     age:number,
//     address:Address

// }
// let user={
//     name:"ayushi",
//     age:21,
//     address:{
//         city:"sre",
//         country:"india",
//         code:12345
//     }
// }
// function get(user:User): boolean{
//     return user.age>18

// }
// const ans=get(user);
// if(ans){
//     console.log("legal age")
// }
// else{
//     console.log("illegal age")
// }





interface People{
    name:string,
    age:number,
    greet:()=>string
}
let people:People={
    name:"Ayushi",
    age:21,
    greet:()=>{
        return "hii"
    }
}
let greeting=people.greet()
console.log(greeting)