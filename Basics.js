var value1 = "mickey"
var value2 = "minny"

console.log(value1 + " & " + value2);

const usrName1 = "jimbru"
const usrName2 = "jinnu"

console.log(usrName1+" & "+usrName2);

var a = [12,13,14,15];

var b = a;
b.pop();



var num = 10;

while(num < 20){
    num++;
}
console.log(num);

//Function Scoped
//var is function scoped
function numPrint(){
    for(var i=1; i < 12; i++){
        console.log(i);
    }
    console.log(i);
}

printNum();


//Brace Scoped
//let and const are brace scoped
function printNum(){
    for(let j=1; j < 12; j++){
        console.log(j);
    }
    //console.log(j);
}

printNum();

var obj ={
    name: "Rocky",
    age : "21",
    place : "bombay"
}

for(var key in obj){
    console.log(key, obj[key]);
}