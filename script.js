let nameInput = document.querySelector("#name")
let imgInput = document.querySelector("#img")
let rankInput = document.querySelector("#rank")

function addToList(){
    let rank = rankInput.value.toLowerCase().trim()
    let tier = document.querySelector("#" + rank)
    if (!tier) return

    let itemContainer = document.createElement("div")
    itemContainer.className = "tier-item"

    let nameEl = document.createElement("p")
    nameEl.textContent = nameInput.value

    let imgEl = document.createElement("img")
    imgEl.src = imgInput.value
    imgEl.alt = nameInput.value || "Tier list image"
    imgEl.addEventListener("click", function() {
        itemContainer.classList.toggle("expanded")
    })

    itemContainer.append(imgEl)
    itemContainer.append(nameEl)
    tier.append(itemContainer)
    reset()
}

function reset(){
    nameInput.value = ""
    imgInput.value = ""
    rankInput.value = ""
}