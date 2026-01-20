const navMenu = document.querySelector(".nav__menu");
const closeButton = document.querySelector(".nav__menu-close")
const openButton = document.querySelector(".nav__menu-open");
// const showAns = document.querySelector(".faq__head");
// const faqAns = document.querySelector(".faq__head");

openButton.addEventListener("click", () => {
    navMenu.style.display = "Flex";
    openButton.style.display = "none";
    closeButton.style.display= "inline-block";

})
closeButton.addEventListener('click', () => {
    navMenu.style.display = "none";
    openButton.style.display = "inline-block";
    closeButton.style.display = "none"; 

})

const themeBtn = document.querySelector(".theme__btn");
themeBtn.addEventListener("click", () => {
    if(document.body.className == "dark"){
        document.body.className = '';
        themeBtn.innerHTML = `<i class="uil uil-moon"></i>`
        localStorage.setItem("theme", "");
        
        
    }
    else {
        document.body.className = "dark";
        themeBtn.innerHTML = `<i class="uil uil-sun"></i>`
        localStorage.setItem("theme", "dark");
}
})
window.addEventListener("load", () => {
    if(localStorage.getItem("theme") == "dark"){
        document.body.className = "dark";
        themeBtn.innerHTML = `<i class="uil uil-sun"></i>`
    }
    else{
        document.body.className = "";
        themeBtn.innerHTML = `<i class="uil uil-moon"></i>`
    }
});

// INITIALIZE ANIMATION
AOS.init();


// showAns.addEventListener("click", ()=>{
//     faqAns.className = "show";
// })