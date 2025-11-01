// abstract class user{
//     name:string
//     constructor(name:string){
//         this.name=name
//     }
//     abstract greet():string
//     hello(){
//         console.log("abstract class can have default implemnntation")
//     }
// }
// class empl extends user{
//     constructor(name:string){
//         super(name)



//     }
//     greet(){
//         console.log(`greet wlaa ${this.name}`)
//         return "hii"
//     }
// }

// const ans=new empl("ayushi")
// console.log(ans.greet())












// type empl={
//     name:string,
//     age:number
// }
// type mng={
//     name:string,
//     department:string
// }
// let e:empl={
//     name:"pari",
//     age:18
// }
// let m:mng={
//     name:"pari",
//     department:"biotech"
// }
// type team=empl & mng
// let t:team={
//     name:"pari",
//     age:18,
//     department:"biotech"
// }
// console.log(t)





// type user1={
//     name:string,
//     age:number
// }
// type user2={
//     name:string,
//     location:string
// }
// type user=user1 | user2

// let u1:user1={
//     name:"pari",
//     age:18
// }

// let u2:user2={
//     name:"pari",
//     location:"india"
// }

// let u:user={
//     name:"pari",
//     age:18,
//         location:"india"


// }
// console.log(u)

// ✅ Must match at least one type
// Extra fields allowed hain.



// type user={
//     name:string,
//     age:number
// }
// type admin={
//     permit:number,
//     name:string
// }
// type u=user | admin

// function greet(people:u){
    // console.log(people.permit)//not possible union
//     console.log(people.name)
// }





// function getmax(nums:number[]){
//     let maxvalue=-1000000;
//     for(let i=0;i<nums.length;i++){
//         if(nums[i]>maxvalue){
//             maxvalue=nums[i]
//         }

//     }
//     return maxvalue;
// }
// getmax([1,2,3,4,5])




// interface user{
//     fn:string;
//     ln:string;
//     age:number
// }
// function filtered(u:user[]){
//     let ans=[]
//     for(let i=0;i<u.length;i++){
//         if(u[i].age>18)
//             ans.push(u[i])
//     }
//     return ans;
// }
// const f=filtered([{fn:"a",ln:"b",age:11},{fn:"c",ln:"d",age:22},{fn:"e",ln:"f",age:43}])
// console.log(f)


interface user{
    name:string,
    age:number
}
function sum(user1:user,user2:user){
    return user1.age+user2.age
}

const res=sum({name:"ayushi",age:21},{name:"pari",age:17})
console.log(res)
