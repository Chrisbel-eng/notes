const notes=JSON.parse(localStorage.getItem("notes")) || [];
const cancelBtn=document.getElementById("cancelBtn");
const saveBtn=document.getElementById("saveBtn");
const noteForm=document.getElementById("noteForm");
const titleInput=document.getElementById("titleInput");
const contentInput=document.getElementById("contentInput");


cancelBtn.addEventListener("click",()=>{
    window.location.href="notes.html";
})

const editIndex=localStorage.getItem("editIndex");
if(editIndex!==null && notes[editIndex])
{
    titleInput.value=notes[editIndex].title;
    contentInput.value=notes[editIndex].content;
}

noteForm.addEventListener("submit", (e) => {
    e.preventDefault();
    
    const note={
        "title":titleInput.value,
        "content":contentInput.value
        };
    
    const editIndex=localStorage.getItem("editIndex");

    

    if (editIndex !== null) {
        notes[editIndex] = note;
    } 
    else {
        
        notes.unshift(note);
        
        
        }
    localStorage.setItem("notes",JSON.stringify(notes));
    localStorage.removeItem("editIndex");
    window.location.href="notes.html"})
    