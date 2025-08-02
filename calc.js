//assignment
function processNum(calc){
    const a = Number(document.getElementById('fnum').value);
    const b = Number(document.getElementById('snum').value);
    if(a=="" || b==""){
        document.getElementById("result").innerHTML = "Both values are required.";
        document.getElementById("result").style.color="red";
        return;
    } else if(isNaN(a) || isNaN(b)){
        document.getElementById("result").innerHTML = "Invalid input type, Enter numbers only";document.getElementById("result").style.color="red";
        return;
    }
    document.getElementById("result").style.color="green";
    if(calc === "add"){
        addNum(a,b)
    } else if(calc === "sub"){
        subNum(a,b)  
    } else if(calc === "multi"){
        multiNum(a,b) 
    } else {
        document.getElementById("result").style.color="red";
        document.getElementById("result").innerHTML = "Invalid Operation";
    }
}

function addNum(a,b){
    document.getElementById("result").innerHTML = a+b;
}
function subNum(a,b){
    document.getElementById("result").innerHTML = a-b;
}
function multiNum(a,b){
    document.getElementById("result").innerHTML = a*b;
}


// function checkInput(a,b){
//     if(a=="" || b==""){
//         document.getElementById("result").innerHTML = "Both values are required.";
//         document.getElementById("result").style.color="red";
//         return false;
//     }

//     if(isNaN(a) || isNaN(b)){
//         document.getElementById("result").innerHTML = "Invalid input type, Enter numbers only";document.getElementById("result").style.color="red";
//         return false;
//     }
//     document.getElementById("result").style.color="green";
//     return true;
// }

// function addNum(){
//     document.getElementById("result").innerHTML = "123";
//     const a = Number(document.getElementById('fnum').value);
//     const b = Number(document.getElementById('snum').value);
//     let flag = checkInput(a,b);
//     if(flag){
//         document.getElementById("result").innerHTML = a+b;
//     }
// }

// function subNum(){
//     document.getElementById("result").innerHTML = "123";
//     const a = Number(document.getElementById('fnum').value);
//     const b = Number(document.getElementById('snum').value);
//     let flag = checkInput(a,b);
//     if(flag){
//         document.getElementById("result").innerHTML = a-b;
//     }
// }

// function multiNum(){
//     document.getElementById("result").innerHTML = "123";
//     const a = Number(document.getElementById('fnum').value);
//     const b = Number(document.getElementById('snum').value);
//     let flag = checkInput(a,b);
//     if(flag){
//         document.getElementById("result").innerHTML = a*b;
//     }
// }






