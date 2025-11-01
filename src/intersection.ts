
interface manager{
    name:string,
    age:number
}
interface employee{
    name:string,
    department:string
}
type teamlead=manager & employee
let t:teamlead={
    name:"ayushi",
    age:21,
    department:"cse"
}
console.log(t)