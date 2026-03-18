let para = document.querySelector("p");
let inp = document.querySelector("#inp");

//tracks small changes and only triggers on character keys ----
// inp.addEventListener("input", function() {      
//     console.log(inp.value);
//     para.innerText = inp.value;
// })


//tracks final change after initial state ----
inp.addEventListener("change", function() {
    console.log(inp.value);
    para.innerText = inp.value;
})