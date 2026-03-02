const przycisk = document.querySelector(".przycisk");
const tekst = document.querySelector("input");
przycisk.addEventListener("mouseover", function(){

    przycisk.classList.add("animate");
});
przycisk.addEventListener("mouseout", function(){

    przycisk.classList.remove("animate");
});

przycisk.addEventListener("click", function () {
    klikniecie()
});


document.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
      klikniecie()
    }
  }); 

function klikniecie(){
    tekst.classList.toggle("inp_clicked");
    tekst.classList.toggle("inp_not_clicked");

    setTimeout(function () {
        tekst.classList.toggle("inp_clicked");
        tekst.classList.toggle("inp_not_clicked");
    }, 400);
}