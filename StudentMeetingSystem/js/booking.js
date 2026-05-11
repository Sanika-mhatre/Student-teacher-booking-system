document.addEventListener("DOMContentLoaded", () => {
  protectStudentPage();

  const form = document.getElementById("bookingForm");
  const dateInput = document.getElementById("date");
  if (dateInput) dateInput.min = new Date().toISOString().split("T")[0];

  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    clearMsg("bookingMsg");

    const studentName = document.getElementById("studentName").value.trim();
    const className = document.getElementById("className").value.trim();
    const rollNo = document.getElementById("rollNo").value.trim();
    const teacherName = document.getElementById("teacherName").value.trim();
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;

    if (!studentName || !className || !rollNo || !teacherName || !date || !time) {
      showMsg("bookingMsg", "All fields are required.");
      return;
    }
    if (Number(rollNo) <= 0 || isNaN(Number(rollNo))) {
      showMsg("bookingMsg", "Please enter a valid roll number.");
      return;
    }

    const user = auth.currentUser;
    if (!user) {
      showMsg("bookingMsg", "Please login again.");
      return;
    }

    const bookingData = {
      studentName,
      class: className,
      rollNo,
      teacherName,
      date,
      time,
      userId: user.uid,
      userEmail: user.email,
      status: "Pending",
      createdAt: firebase.database.ServerValue.TIMESTAMP
    };

    try {
      const newBookingRef = database.ref("bookings").push();
      await newBookingRef.set(bookingData);

      localStorage.setItem("lastBooking", JSON.stringify({
        bookingId: newBookingRef.key,
        ...bookingData,
        createdAt: Date.now()
      }));

      showMsg("bookingMsg", "Booking submitted successfully!", "success");
      setTimeout(() => window.location.href = "summary.html", 800);
    } catch (error) {
      showMsg("bookingMsg", error.message);
    }
  });
});
