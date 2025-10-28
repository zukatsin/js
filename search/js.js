const searcheForm = document.getElementById("search-form")
const searchbox = document.getElementById("searchebox")
const searchresult = document.getElementById("search-result")
const showMoreBtn = document.getElementById("show-more-btn")
const accessKey = "0n84lJ2IjvN62nmk04nyqn6AORtq69iKeNO8n_U9cmU"

let keyword = ""
let page = 1

async function searchImage() {
    keyword = searchbox.value
    const url = `https://api.unsplash.com/search/photos?page=${page}&query=${keyword}&client_id=${accessKey}&per_page=12`

    const response = await fetch(url)
    const data = await response.json()

    if(page === 1) {
        searchresult.innerHTML = ""
    }

    const results = data.results

    results.map((result) => {
        const image = document.createElement("img")
        image.src = result.urls.small
        const imageLink = document.createElement("a")
        imageLink.href = result.links.html
        imageLink.target = "_blank"

        imageLink.appendChild(image)
        searchresult.appendChild(imageLink)
    })
    showMoreBtn.style.display = "block"

}

searcheForm.addEventListener("submit", (e) => {
    e.preventDefault()
    page = 1 
    searchImage()
})

showMoreBtn.addEventListener("click", () => {
    page++ 
    searchImage()
})