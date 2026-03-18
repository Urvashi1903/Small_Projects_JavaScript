let url = "http://universities.hipolabs.com/search?name=";
let btn = document.querySelector("button");

btn.addEventListener("click", async ()=> {
    let name = document.querySelector("input").value;
    // name.innerText = "";
    let colArr = await getColleges(name);
    show(colArr);
})

function show(colArr){
    let ul = document.querySelector("ul");
    ul.innerText = "";
    for(col of colArr){
        let li = document.createElement("li");
        li.innerText = col.name;
        ul.appendChild(li);
    }
}

async function getColleges(country) {
    try {
        let res = await axios.get(url + country);
        return res.data;
    }catch(err){
        console.log(err);
        return [];
    }
}