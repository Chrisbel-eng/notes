const navHome=document.querySelector(".nav-home");
navHome.addEventListener("click",()=>{
    window.location.href="index.html";
})
const navNotes=document.querySelector(".nav-notes");
navNotes.addEventListener("click",()=>{
    window.location.href="notes.html";
})
const addBtn=document.getElementById("addBtn");
addBtn.addEventListener("click",()=>{
    window.location.href="add-note.html";
})
const notesContainer=document.getElementById("notesContainer");
const notes=JSON.parse(localStorage.getItem("notes")) || [];
const popup=document.querySelector(".popup");
document.addEventListener("DOMContentLoaded",()=>{
    
    
    notes.forEach((note,index,notes)=>{
        const div=document.createElement("div");
        div.classList.add("note");
        const btnDiv=document.createElement("div");
        const p=document.createElement("p");
        console.log(note.title);
        p.textContent=note.title;
        const deleteBtn=document.createElement("button");
        const editBtn=document.createElement("button");
        const popupTitle=document.getElementById("popupTitle");
        const popupContent=document.getElementById("popupContent");
        
        
        deleteBtn.classList.add("deleteBtn");
        deleteBtn.textContent="Delete";
        editBtn.classList.add("editBtn");
        editBtn.textContent="Edit";
        deleteBtn.addEventListener("click",()=>{
            notes.splice(index,1);
            localStorage.setItem("notes",JSON.stringify(notes));
            
            location.reload();
        });

        editBtn.addEventListener("click",()=>{
            localStorage.setItem("editIndex",index);
            window.location.href="add-note.html";
            
        })
        
        notesContainer.appendChild(div);
        div.addEventListener("click",()=>
        {   popupTitle.textContent=note.title;
            popupContent.textContent=note.content;
            popup.classList.remove("hidden");

            
        });
        

        div.appendChild(p);
        div.appendChild(btnDiv);
        btnDiv.appendChild(deleteBtn);
        btnDiv.appendChild(editBtn);
    })
        
    

    
    
})
popup.addEventListener("click",(e)=>{
    
    if(e.target===popup)
    {
        popup.classList.add("hidden");
    }
})

const closePopup=document.getElementById("closePopup");
closePopup.addEventListener("click",()=>{

            popup.classList.add("hidden");
        })