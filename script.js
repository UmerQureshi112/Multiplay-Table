let table = document.querySelector("#table");
let extent = document.querySelector("#extent");
let submit = document.querySelector("#submit");
let clear = document.querySelector("#clear");
let ul = document.querySelector("ul");

submit.addEventListener("click", ()=>{

 ul.textContent = '';

 let TbV = Number(table.value);
 let EXT = Number(extent.value);

 for (let i = 1; i <= EXT; i++) {
    
    let li = document.createElement("li")
    li.textContent = `${TbV + " X " + i + " = " + TbV * i}`
    ul.appendChild(li);
 
    
 }

 table.value = ""
 extent.value = ""
})

clear.addEventListener("click", ()=>{
   ul.remove()
  ul.style.transition = "0.5s";
})
