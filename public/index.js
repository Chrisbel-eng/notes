const addNoteBtn=document.getElementById("addNoteBtn");

addNoteBtn.addEventListener("click",()=>{
    window.location.href="add-note.html";
})
const navHome=document.querySelector(".nav-home");
navHome.addEventListener("click",()=>{
    window.location.href="index.html";
})
const navNotes=document.querySelector(".nav-notes");
navNotes.addEventListener("click",()=>{
    window.location.href="notes.html";
})