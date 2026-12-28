// Zoom cards only on devices with a mouse
if (window.matchMedia('(hover: hover) and (min-width: 769px)').matches) {
    document.querySelectorAll(".one").forEach((box) => {
        box.style.transition = "transform 0.2s ease";
        box.addEventListener('mouseenter', () => {
            box.style.transform = 'scale(1.1)';
        });
        box.addEventListener('mouseleave', () => {
            box.style.transform = 'scale(1)';
        });
    });
}
let navbtn1=  document.getElementById("btnright")
        navbtn1.addEventListener("mouseenter",()=>{
             navbtn1.style.backgroundColor="green";
             navbtn1.style.color=" #fff"
        });
        navbtn1.addEventListener("mouseleave",()=>{
            navbtn1.style.backgroundColor="#46a8b990";
        });

 let navbtn2=  document.getElementById("btnleft")
        navbtn2.addEventListener("mouseenter",()=>{
             navbtn2.style.backgroundColor="red";
             navbtn2.style.color=" #fff"
        });
        navbtn2.addEventListener("mouseleave",()=>{
            navbtn2.style.backgroundColor="#46a8b990";
        });

