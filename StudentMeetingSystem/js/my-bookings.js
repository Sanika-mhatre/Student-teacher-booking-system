document.addEventListener("DOMContentLoaded", () => {
  protectStudentPage();
  const list = document.getElementById("bookingsList");

  auth.onAuthStateChanged((user) => {
    if (!user) return;

    database.ref("bookings").orderByChild("userId").equalTo(user.uid).on("value", (snapshot) => {
      list.innerHTML = "";
      if (!snapshot.exists()) {
        list.innerHTML = `<div class="card"><p>No bookings found.</p></div>`;
        return;
      }

      snapshot.forEach((child) => {
        const b = child.val();
        list.innerHTML += `
          <div class="booking-card">
            <h3>${b.teacherName}</h3>
            <p><b>Student:</b> ${b.studentName}</p>
            <p><b>Class:</b> ${b.class}</p>
            <p><b>Roll No:</b> ${b.rollNo}</p>
            <p><b>Date:</b> ${b.date}</p>
            <p><b>Time:</b> ${b.time}</p>
            <p><b>Status:</b> <span class="badge ${b.status.toLowerCase()}">${b.status}</span></p>
          </div>`;
      });
    });
  });
});
