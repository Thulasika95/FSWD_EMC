function delay(){
    return new Promise(function(pass, fail){
    setTimeout(function(){
        console.log("paying")
        fail()
    }, 1000*5)
})
}

// console.log("thulasi paying 100")


//callback hell ES5 (nested callback function)
// delay().then(function(){
//     console.log("paid successfull")
// }).catch(function(){
//     console.log("Not paid")
// })

// ES6 new way
async function payment() {
    try{
        console.log("thulasi paying 100")
        await delay()
        console.log("paid successfull")
    }
    catch{
        console.log("Not paid")
    }
}

payment()