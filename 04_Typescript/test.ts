// let data:number = 10

// console.log(n1)

// data = "thulasi"

// console.log(data)


//Data Types Declarations
let n1:number = 10
let user:string = "thulasi"
let check:boolean = true

let arr:number[] = [1, 2, 3]
let arr2:string[] = ["thano", "sinthu", "thulasi"]
let arr3:any[] = [1, "doni", true]


type userData = {
    name:string;
    age:number;
    address: {
        address1:string;
        zipcode:number;
    }
}

let users:userData = {
    name:"thulasi",
    age:31,
    address: {
        address1:"abc",
        zipcode:123455
    }
}

// console.log(users.place)

// function add(a:number, b:number){
//     return a+b
// }

function add(a, b):number{
    return a+b
}

add(4, 5)