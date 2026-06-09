const btnToggle = document.getElementById('btnToggle');
const mobileNavbar = document.getElementById('mobile-navbr');

btnToggle.onclick = function(){
    mobileNavbar.classList.toggle('active');
}