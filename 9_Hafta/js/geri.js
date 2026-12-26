const geriBaglantisi = document.querySelector("#geriBaglantisi");

geriBaglantisi.addEventListener("click", function (olay) {
    if (history.length > 1) {
        olay.preventDefault();
        history.back();
    }
});