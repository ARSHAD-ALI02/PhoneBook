let phonebook = JSON.parse(localStorage.getItem("myContacts")) || [];
if (phonebook.length > 0) {
    displayContact();
}
let editIndex = null;

function addContact(name, phone, address) {

    let nameFromHTML = document.getElementById("nameInput").value;
    let phoneFromHTML = document.getElementById("phoneInput").value;
    let addressFromHTML = document.getElementById("addressInput").value;
    if (nameFromHTML === "" || phoneFromHTML === "") {
        alert("⚠️ Please enter Name and Phone Number!");
        return;
    }

    let newContact = {
        Name: nameFromHTML,
        phone_number: phoneFromHTML,
        address: addressFromHTML,
    };

    phonebook.push(newContact);

    saveData();

    displayContact();

    console.log("New Contact Added", newContact);
    console.log(phonebook);

    document.getElementById("nameInput").value = "";
    document.getElementById("phoneInput").value = "";
    document.getElementById("addressInput").value = "";
    document.getElementById("imageInput").value = "";

    alert("✅ Contact Saved Successfully!");

}

function searchContact() {

    let searchValue = document.getElementById("searchInput").value;

    let listDiv = document.getElementById("contactList");

    listDiv.innerHTML = "";

    for (let i = 0; i < phonebook.length; i++) {
        let contact = phonebook[i];

        if (contact.Name.includes(searchValue)) {

            listDiv.innerHTML += `
            <div class = "contact-card">
               <div class = "info">
                <strong>${contact.Name}</strong><br>
                <span>📞 ${contact.phone_number}</span><br>
                <span>📍 ${contact.address}</span> 
               </div>
               <button class = "delete-btn" onclick = "deleteContact(${i})">Delete</button>
            </div>
        `;

        }
    }
}


function deleteContact(index) {

    phonebook.splice(index, 1);

    saveData();

    displayContact();
}

function displayContact() {

    let listDiv = document.getElementById("contactList");

    listDiv.innerHTML = "";

    for (let i = 0; i < phonebook.length; i++) {
        let contact = phonebook[i];

        listDiv.innerHTML += `
        <div class="contact-card">
        <div class="info">
            <strong>${contact.Name}</strong><br>
            <span>📞 ${contact.phone_number}</span><br>
            <span>📍 ${contact.address}</span> 
        </div>
        <button class="edit-btn" onclick="editContact(${i})">✏️ Edit</button>
        
        <button class="delete-btn" onclick="deleteContact(${i})">🗑️ Delete</button>
    </div>
`;
    }
}

function showSection(id) {

    document.getElementById('addSection').style.display = 'none';
    document.getElementById('searchSection').style.display = 'none';
    document.getElementById('updateSection').style.display = 'none';


    document.getElementById(id).style.display = 'block';
}

function editContact(index) {

    editIndex = index;

    document.getElementById("updateName").value = phonebook[index].Name;
    document.getElementById("updatePhone").value = phonebook[index].phone_number;
    document.getElementById("updateAddress").value = phonebook[index].address;

    showSection('updateSection');
}

function saveUpdate() {

    let newName = document.getElementById("updateName").value;
    let newPhone = document.getElementById("updatePhone").value;
    let newAddress = document.getElementById("updateAddress").value;


    phonebook[editIndex] = {
        Name: newName,
        phone_number: newPhone,
        address: newAddress
    };

    saveData();

    displayContact();

    showSection('searchSection');

    editIndex = null;
}

function saveData() {

    localStorage.setItem("myContacts", JSON.stringify(phonebook));
}