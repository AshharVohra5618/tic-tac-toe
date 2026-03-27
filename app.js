// let boxes = document.querySelectorAll('.box')

// let turnO = true

// const winPatterns = [
//     [0,1,2], [3,4,5], [6.7,8]
//     [1,4,7], [0,3,6], [2,5,8]
//     [0,4,8], [2,4,6]
// ]

// boxes.forEach((box) => {
//     box.addEventListener('click' , () => {
//         console.log('chala')
//     if (turnO) {
//         box.innerText = 'o';
//         turnO = false;
//     }else {
//         box.innerText = 'X';
//         turnO = true;
//     }
//     box.disabled = true;
//     checkWinner();
//     })
    
// })

// const checkWinner = () => {
//     for (let pattern of winPatterns){
//         let pos1Val = boxes[pattern[0]].innerText
//         let pos2Val = boxes[pattern[1]].innerText
//         let pos3Val = boxes[pattern[2]].innerText

//         if (pos1Val != "" || pos2Val != '' || pos3Val != ""){
//             if (pos1Val === pos2Val && pos2Val === pos3Val) {
//                 console.log('winner' , pos1Val)
                
//             }
//         }
//     }
// }

player = 1
let turn = true
let currentPlayer = x


function runfn(element){
   
    if (player %2 != 0){
        element.innerHTML = "o"
        player++
        
    }else{
        element.innerHTML = "x"
        player++
        
    }

     if (winner = check()){
     alert('winner')
        location.reload()
}

    }


function check() {
    d1 = div1.innerHTML
    d2 = div2.innerHTML
    d3 = div3.innerHTML
    d4 = div4.innerHTML
    d5 = div5.innerHTML
    d6 = div6.innerHTML
    d7 = div7.innerHTML
    d8 = div8.innerHTML
    d9 = div9.innerHTML

    if (d1 === d2 && d2 === d3 && d1 != "" && d2 != "" && d3 != ""){
        return d1;
    }else if (d4 === d5 && d5 === d6 && d4 != "" && d5 != "" && d6 != ""){
        return d4;
    }else if (d7 === d8 && d8 === d9 && d7 != "" && d8 != "" && d9 != ""){
        return d7;
    }else if (d1 === d4 && d4 === d7 && d1 != "" && d4 != "" && d7 != ""){
        return d1;
    }else if (d2 === d5 && d5 === d8 && d2 != "" && d5 != "" && d8 != ""){
        return d2
    }else if (d3 === d6 && d6 === d9 && d3 != "" && d6 != "" && d9 != ""){
        return d3;
    }else if (d1 === d5 && d5 === d9 && d1 != "" && d5 != "" && d9 != ""){
        return d1
    }else if (d3 === d5 && d5 === d7 && d3 != "" && d5 != "" && d7 != ""){
        return d3
    }

    // else if (d1 != d2 && d2 != d3 && d1 != "" && d2 != "" && d3 != ""){
    //     return d1;
    // }else if (d4 != d5 && d5 != d6 && d4 != "" && d5 != "" && d6 != ""){
    //     return d4;
    // }else if (d7 != d8 && d8 != d9 && d7 != "" && d8 != "" && d9 != ""){
    //     return d4;
    // }else if (d1 != d4 && d4 != d7 && d1 != "" && d4 != "" && d7 != ""){
    //     return d1;
    // }else if (d2 != d5 && d5 != d8 && d2 != "" && d5 != "" && d8 != ""){
    //     return d2;
    // }else if (d3 != d6 && d6 != d9 && d3 != "" && d6 != "" && d9 != ""){
    //     return d3;
    // }else if (d1 === d5 && d5 === d9 && d1 != "" && d5 != "" && d9 != ""){
    //     return d1;
    // }else if (d3 === d5 && d5 === d7 && d3 != "" && d5 != "" && d7 != ""){
    //     return d3
    // }
}
//     function draw() {
//     d1 = div1.innerHTML
//     d2 = div2.innerHTML
//     d3 = div3.innerHTML
//     d4 = div4.innerHTML
//     d5 = div5.innerHTML
//     d6 = div6.innerHTML
//     d7 = div7.innerHTML
//     d8 = div8.innerHTML
//     d9 = div9.innerHTML

//     if (d1 != d2 && d2 === d3 && d1 != "" && d2 != "" && d3 != ""){
//         return d1;
//     }else if (d4 != d5 && d5 === d6 && d4 != "" && d5 != "" && d6 != ""){
//         return d4;
//     }else if (d7 != d8 && d8 === d9 && d7 != "" && d8 != "" && d9 != ""){
//         return d7;
//     }else if (d1 != d4 && d4 === d7 && d1 != "" && d4 != "" && d7 != ""){
//         return d1;
//     }else if (d2 != d5 && d5 === d8 && d2 != "" && d5 != "" && d8 != ""){
//         return d2
//     }else if (d3 != d6 && d6 === d9 && d3 != "" && d6 != "" && d9 != ""){
//         return d3;
//     }else if (d1 != d5 && d5 === d9 && d1 != "" && d5 != "" && d9 != ""){
//         return d1
//     }else if (d3 != d5 && d5 === d7 && d3 != "" && d5 != "" && d7 != ""){
//         return d3
//     }
// }

function reset(){
    location.reload()
}