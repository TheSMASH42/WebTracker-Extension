const inputEl = document.getElementById("input-el")
const saveEl = document.getElementById("save-btn")
const ulEl = document.getElementById("ul-el")
const deleteEl = document.getElementById("delete-btn")
const tabEl = document.getElementById("tab-btn")

let input = []
const InputFromLocalStorage = JSON.parse(localStorage.getItem("input"));

if (InputFromLocalStorage) {
    input = InputFromLocalStorage;
    render(input)
}


tabEl.addEventListener("click", function () {

    chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
        input.push(tabs[0].url);
        localStorage.setItem("input", JSON.stringify(input));
        render(input);

    })
    localStorage.setItem("input", JSON.stringify(input))
    const InputFromLocalStorage = JSON.parse(localStorage.getItem("input"));

    if (InputFromLocalStorage) {
        input = InputFromLocalStorage;
        render(input)
    }



    console.log(tabs[0].url)
})

saveEl.addEventListener("click", function () {
    input.push(inputEl.value)

    if (inputEl.value === "") {
        return;
    }
    inputEl.value = ""
    localStorage.setItem("input", JSON.stringify(input))

    render(input)
})

deleteEl.addEventListener("dblclick", function () {
    //input = ""
    input = []
    localStorage.clear()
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