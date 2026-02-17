function createGreeting() {

    const imageInput = document.getElementById("imageInput");

    if (!imageInput.files[0]) {
        alert("من فضلك ارفع صورة");
        return;
    }

    const reader = new FileReader();

    reader.onload = function(e) {
        const card = document.getElementById("card");
        card.style.backgroundImage = `url(${e.target.result})`;
        card.classList.remove("hidden");

        document.getElementById("downloadBtn").classList.remove("hidden");
    }

    reader.readAsDataURL(imageInput.files[0]);
}


function downloadCard() {
    const card = document.getElementById("card");

    html2canvas(card).then(canvas => {
        const link = document.createElement("a");
        link.download = "ramadan-greeting.png";
        link.href = canvas.toDataURL();
        link.click();
    });
}
