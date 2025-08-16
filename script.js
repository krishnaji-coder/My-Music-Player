//  TASK === 1

// let h1 = document.querySelector("h1");
// let btn = document.querySelector("button");
// let flag = false;
// btn.addEventListener("click",function(){
//     if(flag){
//         h1.style.color = "black";
//         flag = false;
//     }else{
//         h1.style.color = "red";
//         flag = true;
//     }
// })


//   TASK === 2
let aud = document.querySelectorAll("audio");
let btn = document.querySelectorAll("button");

// Sab audio pause karne ka function
function calledPause() {
    aud.forEach(function(audio) {
        audio.pause();
        audio.currentTime = 0; // reset to start
    });
}

// Audio 1
btn[0].addEventListener("click", function() {
    calledPause();
    aud[0].play();
});

// Audio 2
btn[1].addEventListener("click", function() {
    calledPause();
    aud[1].play();
});

// Audio 3
btn[2].addEventListener("click", function() {
    calledPause();
    aud[2].play();
});

// Audio 4
btn[3].addEventListener("click", function() {
    calledPause();
    aud[3].play();
});

// Audio 5
btn[4].addEventListener("click", function() {
    calledPause();
    aud[4].play();
});

// Audio 6
btn[5].addEventListener("click", function() {
    calledPause();
    aud[5].play();
});


btn[6].addEventListener("click", function() {
    calledPause();
    aud.pause();
});



