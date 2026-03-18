let btn = document.querySelector("button");
btn.addEventListener("click" , function(){
    let rgbColor = getRandomColor();  //call function

    let h1 = document.querySelector("h1");   //set rgb color in h1's innertext
    h1.innerText = rgbColor;

    let div = document.querySelector("div");   //set rgb color in div's background color
    div.style.backgroundColor = rgbColor;
})

function getRandomColor() {
    let red = Math.floor(Math.random() * 255);
    let green = Math.floor(Math.random() * 255);
    let blue = Math.floor(Math.random() * 255);

    let color = `rgb(${red},${green},${blue})`;
    return color;
}