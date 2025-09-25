contact=document.getElementById("contact");
contact.addEventListener("click",num);

function num(event){
 event.target.textContent = "+91 9885029367";
}
contact.addEventListener("mouseleave",leave);

function leave(event){
 event.target.textContent = "Contact";
}
function maps(){
    maps = document.getElementById("maps");
    maps.href="https://maps.app.goo.gl/NayC4grUNX4SthWy9";
    maps.click();
}