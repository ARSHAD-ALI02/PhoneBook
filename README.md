# 📱 Smart PhoneBook App

A modern, single-page application (SPA) to manage contacts efficiently. Built with **HTML, CSS, and JavaScript**, featuring local storage persistence and image handling.

🔗 **Live Demo:** [https://phonebook-4th.netlify.app/](https://phonebook-4th.netlify.app/)

---

## 🚀 Features

### Core Functionalities (CRUD)
- **➕ Create:** Add new contacts with Name, Phone Number, Address, and Profile Picture.
- **📖 Read:** View your contact list with a clean UI.
- **✏️ Update:** Edit existing contact details instantly.
- **🗑️ Delete:** Remove unwanted contacts with a single click.

### ✨ Smart Features
- **🔍 Real-time Search:** Filter contacts instantly by name as you type.
- **💾 Local Storage:** Data persists even after refreshing the page or closing the browser.
- **📸 Image Handling:** Upload profile pictures (auto-compressed to save storage).
- **🔔 Smart Alerts:** Uses `SweetAlert` for beautiful success and error notifications.
- **📱 Responsive Design:** Works smoothly on desktop and mobile.

---

## 🛠️ Tech Stack

- **Frontend:** HTML5, CSS3, JavaScript (ES6+)
- **Storage:** Browser LocalStorage (No database required)
- **Libraries:** [SweetAlert](https://sweetalert.js.org/) (for popups)
- **Deployment:** Netlify


---

## ⚙️ How It Works

1. **Data Structure:** Contacts are stored as an Array of Objects in JavaScript.
   ```javascript
   let contact = {
       Name: "Ali",
       phone_number: "03001234567",
       address: "Lahore",
       image: "base64_string..."
   };

   Author: Arshad Ali
   Student of BS Computer Science
   
