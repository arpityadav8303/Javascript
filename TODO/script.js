const inputbox = document.querySelector("#input-box");  // Fixed selector
const listContainer = document.querySelector("#list");  // Fixed selector

function AddTask() {
    if (inputbox.value === '') {
        alert("Please enter a task");
    } else {
        let li = document.createElement("li");
        li.innerHTML = inputbox.value;        // Set content to li, not container
        listContainer.appendChild(li);       // Append li to container
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);
    
    }
     inputbox.value = '';  
}
// Add keyboard event listener for Enter key
inputbox.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        AddTask();
    }
});

listContainer.addEventListener("click", function(e) {
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked");
        saveData();
    } else if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
        saveData();
    }
}, false);

function saveData() {
    localStorage.setItem("data", listContainer.innerHTML);
}

function showTask() {
    listContainer.innerHTML = localStorage.getItem("data");
}

showTask();