let input = document.getElementById("todo-input");
let addBtn = document.getElementById("add-btn");
let ul = document.getElementById("todo-list");
addBtn.addEventListener("click", function() {
    let newValue = input.value;
    if(newValue === "") {
        return;
    }  else{
    let li = document.createElement("li");
    li.innerHTML =  `<i class="fa-solid fa-circle"></i>
                <span>${newValue}</span>
            <i class="fa-solid fa-trash-can-arrow-up"></i>`;
  ul.appendChild(li);
    input.value = "";  
    }
});

ul.addEventListener("click", function(e) {
   if (e.target.classList.contains('fa-trash-can-arrow-up')){
    e.target.parentElement.remove();
    } else if(e.target.classList.contains('fa-circle')){
        e.target.classList.replace('fa-circle', 'fa-circle-check');
        e.target.parentElement.classList.add('completed');
    } else if(e.target.classList.contains('fa-circle-check')){
        e.target.classList.replace('fa-circle-check', 'fa-circle');
        e.target.parentElement.classList.remove('completed');
    } else if(e.target.tagName === 'SPAN'){
        e.target.previousElementSibling.classList.toggle('fa-circle');
        e.target.previousElementSibling.classList.toggle('fa-circle-check');
        e.target.parentElement.classList.toggle('completed');
    }
    


}
);
input.addEventListener("keypress", function(e) {
    if(e.key === "Enter") {
        addBtn.click();
    }
}
);