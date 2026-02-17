const treeDiv = document.getElementById("tree");
const addBtn = document.getElementById("addBtn");
const childInput = document.getElementById("childName");
const parentInput = document.getElementById("parentName");

// Load from localStorage or empty array
let list = JSON.parse(localStorage.getItem("familyTree"))  [];

/* -------- ENTER KEY -------- */
document.addEventListener("keydown", function(e){
    if(e.key === "Enter"){
        e.preventDefault();
        addElement();
    }
});

/* -------- RENDER TREE -------- */
function renderTree(parent = null, container = treeDiv){
    list.filter(p => p.parent === parent).forEach(person => {
        const div = document.createElement("div");
        div.className = "card";

        const nameSpan = document.createElement("span");
        nameSpan.innerHTML = `<b>${person.name}</b>`;

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "O'chirish";
        deleteBtn.className = "delete-btn";
        deleteBtn.onclick = () => deletePerson(person.name);

        div.appendChild(nameSpan);
        div.appendChild(deleteBtn);
        container.appendChild(div);

        const childContainer = document.createElement("div");
        childContainer.className = "child-container";
        container.appendChild(childContainer);

        renderTree(person.name, childContainer);
    });
}

/* -------- ADD PERSON -------- */
function addElement(){
    const name = childInput.value.trim();
    const parent = parentInput.value.trim()  null;

    if(!name){
        alert("Farzand ismini kiriting!");
        return;
    }

    if(list.some(p => p.name === name)){
        alert("Bu ism allaqachon mavjud!");
        return;
    }

    if(parent && !list.some(p => p.name === parent)){
        alert("Ota-ona topilmadi!");
        return;
    }

    list.push({name, parent});
    saveList(); // save to localStorage
    refreshTree();

    childInput.value = "";
    parentInput.value = "";
}

/* -------- DELETE PERSON + CHILDREN -------- */
function deletePerson(name){
    function remove(target){
        list.filter(p => p.parent === target).forEach(child => remove(child.name));
        list = list.filter(p => p.name !== target);
    }
    remove(name);
    saveList(); // save to localStorage
    refreshTree();
}

/* -------- REFRESH TREE -------- */
function refreshTree(){
    treeDiv.innerHTML = "";
    renderTree();
}

/* -------- SAVE TO localStorage -------- */
function saveList(){
    localStorage.setItem("familyTree", JSON.stringify(list));
}

/* -------- INITIAL RENDER -------- */
refreshTree();

addBtn.addEventListener("click", addElement);