console.log(1)

setTimeout(function(){
    console.log(2)
}, 1000*3)

setTimeout(function(){
    console.log(4)
}, 1000*1)

setTimeout(function(){
    console.log(5)
}, 1000*0)

console.log(3)