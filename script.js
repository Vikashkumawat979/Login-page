const wrapper = document.querySelector('.wrapper');
const registerLink = document.querySelector('.register-link');
const loginLink = document.querySelector('.login-link');

const loginForm = document.querySelector('.form-box.login form');
const registerForm = document.querySelector('.form-box.register form');
const dashboard = document.getElementById('dashboard'); // आपका वेलकम डैशबोर्ड बॉक्स

const userDisplayName = document.getElementById('user-display-name');
const logoutBtn = document.getElementById('logout-btn');

const serverUrl = 'http://localhost:5000/api';

registerLink.onclick = (e) => {
    e.preventDefault();
    wrapper.classList.add('active');
}

loginLink.onclick = (e) => {
    e.preventDefault();
    wrapper.classList.remove('active');
}

registerForm.onsubmit = async (e) => {
    e.preventDefault();
    
    const username = registerForm.querySelector('input[type="text"]').value;
    const email = registerForm.querySelector('input[type="email"]').value;
    const password = registerForm.querySelector('input[type="password"]').value;

    try {
        
        const response = await fetch(`${serverUrl}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, email, password })
        });

        const data = await response.json();
        alert(data.message); 
        
        if (response.ok) {
            registerForm.reset();
            wrapper.classList.remove('active'); 
        }
    } catch (error) {
        alert("Server error! Please check if your backend is running.");
    }
}

loginForm.onsubmit = async (e) => {
    e.preventDefault();
    
    const username = loginForm.querySelector('input[type="text"]').value;
    const password = loginForm.querySelector('input[type="password"]').value;

    try {
       
        const response = await fetch(`${serverUrl}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();
        
        if (response.ok) {
            userDisplayName.textContent = data.username;
            
            wrapper.style.display = 'none';
            dashboard.style.display = 'flex';
            setTimeout(() => {
                dashboard.classList.add('show');
            }, 50);
            
            loginForm.reset();
        } else {
            alert(data.message); 
        }
    } catch (error) {
        alert("Server error! Please check if your backend is running.");
    }
}

logoutBtn.onclick = () => {
    dashboard.classList.remove('show');
    
    setTimeout(() => {
        dashboard.style.display = 'none';
        wrapper.style.display = 'block';
    }, 500); 
}

// const wrapper = document.querySelector('.wrapper');
// const registerLink = document.querySelector('.register-link');
// const loginLink = document.querySelector('.login-link');

// const loginForm = document.querySelector('.form-box.login form');
// const registerForm = document.querySelector('.form-box.register form');
// const dashboard = document.getElementById('dashboard'); 

// const userDisplayName = document.getElementById('user-display-name');
// const logoutBtn = document.getElementById('logout-btn');

// const serverUrl = 'http://localhost:5000/api';

// registerLink.onclick = (e) => {
//     e.preventDefault();
//     wrapper.classList.add('active');
// }

// loginLink.onclick = (e) => {
//     e.preventDefault();
//     wrapper.classList.remove('active');
// }

// registerForm.onsubmit = async (e) => {
//     e.preventDefault();
    
//     const username = registerForm.querySelector('input[type="text"]').value;
//     const email = registerForm.querySelector('input[type="email"]').value;
//     const password = registerForm.querySelector('input[type="password"]').value;

//     try {
//         const response = await fetch(`${serverUrl}/register`, {
//             method: 'POST',
//             headers: { 'Content-Type': 'application/json' },
//             body: JSON.stringify({ username, email, password })
//         });

//         const data = await response.json();
//         alert(data.message); 
        
//         if (response.ok) {
//             registerForm.reset();
//             wrapper.classList.remove('active'); 
//         }
//     } catch (error) {
//         /* ORIGINAL CODE BEFORE OFFLINE SYNC SYSTEM:
//         alert("Server error! Please check if your backend is running.");
//         */

//         // NEW OFFLINE SUPPORT LOGIC
//         console.log("Server is down. Saving registration data locally...");
        
//         const userData = { username, email, password };
//         let pendingUsers = JSON.parse(localStorage.getItem('pendingUsers')) || [];
//         pendingUsers.push(userData);
//         localStorage.setItem('pendingUsers', JSON.stringify(pendingUsers));
        
//         alert("Server is offline. Your registration details have been saved locally and will sync automatically once the backend is running.");
        
//         registerForm.reset();
//         wrapper.classList.remove('active');
//     }
// }

// loginForm.onsubmit = async (e) => {
//     e.preventDefault();
    
//     const username = loginForm.querySelector('input[type="text"]').value;
//     const password = loginForm.querySelector('input[type="password"]').value;

//     try {
//         const response = await fetch(`${serverUrl}/login`, {
//             method: 'POST',
//             headers: { 'Content-Type': 'application/json' },
//             body: JSON.stringify({ username, password })
//         });

//         const data = await response.json();
        
//         if (response.ok) {
//             userDisplayName.textContent = data.username;
            
//             wrapper.style.display = 'none';
//             dashboard.style.display = 'flex';
//             setTimeout(() => {
//                 dashboard.classList.add('show');
//             }, 50);
            
//             loginForm.reset();
//         } else {
//             alert(data.message); 
//         }
//     } catch (error) {
//         /* ORIGINAL CODE BEFORE OFFLINE SYNC SYSTEM:
//         alert("Server error! Please check if your backend is running.");
//         */

//         // NEW OFFLINE ERROR HANDLING FOR LOGIN
//         alert("Login failed! The backend server is currently offline. Please start your server and try again.");
//     }
// }

// logoutBtn.onclick = () => {
//     dashboard.classList.remove('show');
    
//     setTimeout(() => {
//         dashboard.style.display = 'none';
//         wrapper.style.display = 'block';
//     }, 500); 
// }

// // --- AUTOMATIC OFFLINE DATA BACKGROUND SYNC SYSTEM ---
// setInterval(async () => {
//     let pendingUsers = JSON.parse(localStorage.getItem('pendingUsers')) || [];

//     if (pendingUsers.length > 0) {
//         console.log("Pending offline data found. Attempting to sync with backend...");
//         const userToSync = pendingUsers[0];

//         try {
//             const response = await fetch(`${serverUrl}/register`, {
//                 method: 'POST',
//                 headers: { 'Content-Type': 'application/json' },
//                 body: JSON.stringify(userToSync)
//             });

//             if (response.ok) {
//                 pendingUsers.shift(); 
//                 localStorage.setItem('pendingUsers', JSON.stringify(pendingUsers));
//                 console.log(`User ${userToSync.username} successfully synchronized with the remote database.`);
//             }
//         } catch (error) {
//             console.log("Backend server is still offline. Retrying in 10 seconds...");
//         }
//     }
// }, 10000); // Checks every 10 seconds