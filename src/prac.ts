// iin var

let firstname: String ="ayushi"
let age:Number=21

// in obj

let user:{
    firstname:string,
    age:number
}={
    firstname:"ayushi",
    age:21

}

// in function


function greet(user:{
    firstname:string,
    age:number
}){
    console.log("my name is : "+user.firstname +"and my age is : "+ user.age)
}
greet(user)
