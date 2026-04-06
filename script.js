const thumbs = document.querySelectorAll(".thumb")
const main = document.getElementById("mainImage")

thumbs.forEach(img => {

    img.onclick = () => {

        main.src = img.src

    }

})