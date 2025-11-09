const inputEl = document.getElementById("input-el")
const saveEl = document.getElementById("save-btn")
const ulEl = document.getElementById("ul-el")

let input = []

saveEl.addEventListener("click", function () {
    input.push(inputEl.value)
    if (inputEl.value === "") {
        return;
    } else {
        render()
    }
    inputEl.value = ""
})

function render() {
    let myweb = ""
    for (i = 0; i < input.length; i++) {
        myweb += `
        <li> 
         <a target="blank_" href = &{input[i]}>
            ${input[i]} 
         </a>`
    }

    ulEl.innerHTML = myweb
}