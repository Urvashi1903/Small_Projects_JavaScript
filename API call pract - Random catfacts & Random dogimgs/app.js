let btn1 = document.querySelector("#btn1");
let btn2 = document.querySelector("#btn2");
let btn3 = document.querySelector("#btn3");
let url1 = "https://catfact.ninja/fact";
let url2 = "https://dog.ceo/api/breeds/image/random";
let url3 = "https://icanhazdadjoke.com/";

btn1.addEventListener("click", async () => {
    let randFact = await getFacts();

    let p = document.querySelector("#para");
    p.innerText = randFact;
    console.log(randFact);
    p.style.backgroundColor = "yellow";
})

btn2.addEventListener("click", async () => {
    let randImgLink = await getImages();

    let img = document.querySelector("#randomImg");
    img.setAttribute("src", randImgLink);
    console.log(randImgLink);
})

btn3.addEventListener("click", async () => {
    let randJoke = await getJokes();

    let p = document.querySelector("#para2");
    p.innerText = randJoke;
    console.log(randJoke);
    p.style.backgroundColor = "lightblue";
})

async function getFacts() {
    try {
        let response = await axios.get(url1);
        return response.data.fact;
    } catch (e) {
        console.log("ERROR - ", e);
        return "Not Fact Found";
    }
}

async function getImages() {
    try {
        let response = await axios.get(url2);
        return response.data.message;

    } catch (e) {
        console.log("ERROR - ", e);
        return "Not Image Found";
    }
}

async function getJokes() {
    try {
        let config = { headers: { Accept: "application/json" } };
        let response = await axios.get(url3, config);
        return response.data.joke;
    } catch (err) {
        console.log(err);
        return "Not found";
    }
}