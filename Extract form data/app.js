let form = document.querySelector("form");
 
form.addEventListener("submit", function(event){
    event.preventDefault();

    let inpName = document.querySelector("#name");
    //let inpName = form.elements[0]; //this.elements[0]
    console.log(inpName.value);

    let inpPass = document.querySelector("#password");
    //let inpPass = form.elements[1]; //this.elements[1]
    console.log(inpPass.value);

    alert(`Hi! ${inpName.value} your password is set to ${inpPass.value}`);
})