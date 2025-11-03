const Speedimg = document.getElementById("Ishowspeed")
const Ishowspeed = "../img/Ishowspeed.jpg";
const Speed = "../img/Speed.jpg";
Speedimg.addEventListener('mouseover', ()=>{
    Speedimg.src = Speed;
});

Speedimg.addEventListener('mouseout' , function() {
    Speedimg.src = Ishowspeed;
});