document.addEventListener("DOMContentLoaded", () => {
  protectAnyUserPage();
  const box = document.getElementById("summaryBox");
  const data = JSON.parse(localStorage.getItem("lastBooking"));

  if (!data) {
    box.innerHTML = `<div class="card"><h2>No recent booking found</h2><a class="btn" href="booking.html">Book Appointment</a></div>`;
    return;
  }

  box.innerHTML = `
    <div class="card success-card">
      <h2>Booking Submitted Successfully</h2>
      <p><b>Student Name:</b> ${data.studentName}</p>
      <p><b>Class:</b> ${data.class}</p>
      <p><b>Roll Number:</b> ${data.rollNo}</p>
      <p><b>Teacher Name:</b> ${data.teacherName}</p>
      <p><b>Date:</b> ${data.date}</p>
      <p><b>Time:</b> ${data.time}</p>
      <p><b>Status:</b> <span class="badge pending">${data.status}</span></p>
      <div class="actions"><a class="btn" href="my-bookings.html">View My Bookings</a><a class="btn secondary" href="booking.html">Book Again</a></div>
    </div>`;
});
