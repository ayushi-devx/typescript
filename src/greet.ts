// function greet(firstname:string){
//     console.log("hello")
// }
// greet("a")



// function sum(a:number,b:number): number{
//     return a+b;
// }
// let res=sum(1,2)
// console.log(res)



// function call(fn:()=>void){
// setTimeout(fn,1000)
// }
// function log(){
//     console.log("hello")
// }
// call(log
// )



function call(fn:(a:string)=>void){
   setTimeout(()=>fn("ayushi"),1000)

}
function greet(name:string){
    console.log("hello"+name)
}
call(greet)
