const firebaseConfig = {
  apiKey: "AIzaSyDFIYLmsGVZuhnu-vrOct1P8VvqQtHttT4",
  authDomain: "booking-meeting-ecfec.firebaseapp.com",
  databaseURL: "https://booking-meeting-ecfec-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "booking-meeting-ecfec",
  storageBucket: "booking-meeting-ecfec.firebasestorage.app",
  messagingSenderId: "272207266103",
  appId: "1:272207266103:web:b57b21f7503cd071841ab2"
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const database = firebase.database();

const ADMIN_EMAIL = "mhatresanika2850@gmail.com";

function showMsg(id, msg, type = "error") {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = msg;
  el.className = `message ${type}`;
}

function clearMsg(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = "";
  el.className = "message";
}

function logout() {
  auth.signOut().then(() => {
    localStorage.removeItem("lastBooking");
    window.location.href = "login.html";
  });
}

function protectStudentPage() {
  auth.onAuthStateChanged((user) => {
    if (!user) {
      window.location.href = "login.html";
      return;
    }
    if (user.email && user.email.toLowerCase() === ADMIN_EMAIL.toLowerCase()) {
      window.location.href = "admin.html";
    }
  });
}

function protectAnyUserPage() {
  auth.onAuthStateChanged((user) => {
    if (!user) window.location.href = "login.html";
  });
}

function protectAdminPage() {
  auth.onAuthStateChanged((user) => {
    if (!user) {
      window.location.href = "login.html";
      return;
    }
    if (!user.email || user.email.toLowerCase() !== ADMIN_EMAIL.toLowerCase()) {
      window.location.href = "dashboard.html";
    }
  });
}
