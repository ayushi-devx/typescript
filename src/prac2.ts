// interface usertype{
//     firstname:string,
//     lastname:string,
//     age:number
// }
// let user:usertype={
//     firstname:"ayushi",
//     lastname:"soni",
//     age:21
// }
// function greet(user:usertype){
//     console.log(user.firstname)
//     console.log(user.lastname)
//     console.log(user.age)
// }
// greet(user)



interface usertype{
    name:string,
    age:number
}
type usertypes={
    name:string,
    age:number
}
let user:usertypes={
    name:"ayushi",
    age:21
}
console.log(user.name, user.age)
