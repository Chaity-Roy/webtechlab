const imageArray = ["c:\Users\User\Pictures\5.jpg","c:\Users\User\Pictures\6.jpg","c:\Users\User\Pictures\3.jpg","c:\Users\User\Pictures\2.jpg","c:\Users\User\Pictures\1.jpg"];
const prevBtn = document.getElementById("prev");.jpg
const nextBtn = document.getElementById("next");

prevBtn.addEventListener("click", goToPrev);
nextBtn.addEventListener("click", goToNext);
const img = document.querySelector("img");

let index = 0;

function goToPrev(){
    index--;
    if(index < 0){
        index = imageArray.length - 1;
    }
    img.src = imageArray[index];

}

function goToNext(){
    index++;
     if (index >= imageArray.length) {
        index = 0; }
    img.src = imageArray[index];

}

const intervalTime = 3000;
setInterval(goToNext, intervalTime);