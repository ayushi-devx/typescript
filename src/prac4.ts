
// interface People{
//     name:string,
//     age:number
// }
// class people implements People{
//     name:string;
//     age:number
//     constructor(name:string, age:number){
//         this.name=name,
//         this.age=age
//     }
//     details(){
//         console.log(`name is ${this.name} and age is ${this.age}`)
//     }

// }
// let user=new people("ayushi",21)
// user.details()




// class shape{
//     area(){
//         console.log("hii i am area")
//     }
// }
// class rectangle extends shape{
//     w:number;
//     l:number
//     constructor(){
//         super()
//         this.w=1;
//         this.l=1
//     }
// }
// const r=new rectangle()
// r.area()






interface user{
    name:string,
    age:number,
    islegal():boolean

}

class manager implements user{
    name:string;
    age:number;
    constructor(name:string,age:number){
        this.name=name;
        this.age=age
    }
    islegal(){
        return this.age>18
    }
}
let m=new manager("ayushi",21)
console.log(m.name);
console.log(m.age)
console.log(m.islegal())