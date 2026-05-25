
/*
setTimeout(Callback_function(){}, time_in_ms){
    
}
*/

var ans = new Promise((res, rej)=>{
    if(true){
        return res();
    }
    else{
        return rej();
    }
})

