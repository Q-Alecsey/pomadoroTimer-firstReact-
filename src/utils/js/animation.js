
let timeOut;
// Добавляем анимацию
document.addEventListener("pointerover", (e) => {

    const {target} = e;

    if (target.matches(".button__city")){

        target.classList.add("outlineElement");
        // Обводка на элементе останется , анимация закончится
        timeOut = setTimeout(() => {
            target.classList.add("outlineElement__Post");
        }, 2);
    }
})
// Убираем анимацию
document.addEventListener("pointerout", (e) => {

    const {target} = e;

    if (target.matches(".button__city")){
        // Обводка на элементе убирается

        target.classList.remove("outlineElement");
        target.classList.remove("outlineElement__Post");

        clearTimeout(timeOut);
    }
})