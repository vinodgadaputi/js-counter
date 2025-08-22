
var countdownelement = document.getElementById('countdown');
var bgimgelement = document.getElementById('bg-image');

 console.log(bgimgelement.src);

var initialcountdown = countdownelement.innerHTML;

var interval = setInterval(function() {
    initialcountdown = initialcountdown -1;

    countdownelement.innerHTML = initialcountdown;

    countdownelement.style.fontSize = initialcountdown * 100 + "px";

    var widthPercent = initialcountdown * 10;


    if(initialcountdown > 0)
        {
    bgimgelement.style.width = widthPercent + "%";  
    bgimgelement.style.marginLeft = ((100 - widthPercent) / 2) + "%";
    bgimgelement.style.display = "block";   
       } 
   else
     {
    bgimgelement.style.width = "0%";
    bgimgelement.style.display = "none"; 
     }

    var backimgpath = initialcountdown % 2 === 0 ? './images/bg1.jpg' : './images/bg2.jpg';

    bgimgelement.src = backimgpath;

     console.log('Interval is Runinng');

    if(initialcountdown <= 0){
        clearInterval(interval);
    }
}, 1000);
