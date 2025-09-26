const tenis = document.querySelector(".img-shoe")
const body = document.querySelector("body")

function trocarImg(image, color) {
    tenis.classList.add("troca-efeito")

    body.style.background = color

    setTimeout(() => {
        tenis.src = image
        tenis.classList.remove("troca-efeito")

    }, 500);


}
