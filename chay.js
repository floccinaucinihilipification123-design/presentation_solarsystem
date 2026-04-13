const slide1= document.getElementById("sld1");
const loading = document.querySelectorAll(".dot");
const start = document.getElementById("start");
const start_button = document.getElementById("start_btn");
const slide3= document.getElementById("sld3");
const slide2= document.getElementById("sld2");
const slide4= document.getElementById("sld4");
const slide5= document.getElementById("sld5");
const slide6= document.getElementById("sld6");
const slide7= document.getElementById("sld7");
const slide8= document.getElementById("sld8");
const slide9= document.getElementById("sld9");
const slide10= document.getElementById("sld10");
const cya = document.getElementById("bye");
const but = document.getElementById("button");
const hehe = document.getElementById("hoho")
function rr(){
    alert("don't click the background bro");
    setTimeout(()=>{
        window.location.href="https://youtu.be/dQw4w9WgXcQ?si=pLs8H4HJehJlbcUe";
},2000);
}
//start
start_button.addEventListener('click',(e)=>{
    e.stopPropagation();

    loading.forEach(dot => {
        dot.style.animationPlayState = "running";
        dot.style.opacity = "1";
    });

    start.style.filter="grayscale(0.7) blur(1.3px)";

    setTimeout(()=>{
        slide1.style.display="block";
        start.style.display="none";
    },3000);
});
//slides
slide1.addEventListener('click',()=>{
    slide1.style.transform="translateX(-1400px)";
    slide2.style.transform="translateX(0px)";
})
slide2.addEventListener('click',()=>{
    slide2.style.transform="translateX(-1400px)";
    slide3.style.transform="translateX(0px)";
})
slide3.addEventListener('click',()=>{
    slide3.style.transform="translateX(-1400px)";
    slide4.style.transform="translateX(0)";
})
slide4.addEventListener('click',()=>{
    slide4.style.transform="translateX(-1400px)";
    slide5.style.transform="translateX(0)";
})
slide5.addEventListener('click',()=>{
    slide5.style.transform="translateX(-1400px)";
    slide6.style.transform="translateX(0)";
})
slide6.addEventListener('click',()=>{
    slide6.style.transform="translateX(-1400px)";
    slide7.style.transform="translateX(0)";
})
slide7.addEventListener('click',()=>{
    slide7.style.transform="translateX(-1400px)";
    slide8.style.transform="translateX(0)";
})
slide8.addEventListener('click',()=>{
    slide8.style.transform="translateX(-1400px)";
    slide9.style.transform="translateX(0)";
})
slide9.addEventListener('click',()=>{
    slide9.style.transform="translateX(-1400px)";
    slide10.style.transform="translateX(0)";
})
slide10.addEventListener('click',()=>{
    slide10.style.transform="translateX(-1400px)";
    cya.style.transform="translateX(0)";
})
but.addEventListener('click',()=>{
    cya.style.display="none";
    hehe.style.display="block";
})
const bro = document.getElementById("ans");
document.querySelector("form").addEventListener("submit", function(e) {
    e.preventDefault();

    const val = document.getElementById("huhu").value.trim();

    if (val === "2") {
        bro.innerText="congrat!,here's the secret";
        setTimeout(()=>{
            window.location.href=window.location.href="https://youtu.be/dQw4w9WgXcQ?si=pLs8H4HJehJlbcUe";
        },2000)
    } else {
        bro.innerText="bro.";
        setTimeout(()=>{
            bro.innerText="";
        },1500)
    }
});