const inputEl = document.getElementById("input-el")
const saveEl = document.getElementById("save-btn")
const ulEl = document.getElementById("ul-el")
const deleteEl = document.getElementById("delete-btn")

let input = []
const InputFromLocalStorage = JSON.parse(localStorage.getItem("input"));

if (InputFromLocalStorage) {
    input = InputFromLocalStorage;
    render(input)
}


saveEl.addEventListener("click", function () {
    input.push(inputEl.value)

    if (inputEl.value === "") {
        return;
    }
    inputEl.value = ""
    localStorage.setItem("input", JSON.stringify(input))

    render(input)
})

deleteEl.addEventListener("dblclick", function(){
    //input = ""
    input= []
    localStorage.clear ()
    render(input)
    //ulEl.textContent = ""
})

function render(websave) {
    let myweb = ""
    for (i = 0; i < websave.length; i++) {
        myweb += `
        <li> 
         <a target="_blank" href = ${websave[i]}>
            ${websave[i]} 
         </a>`
    }

    ulEl.innerHTML = myweb
}