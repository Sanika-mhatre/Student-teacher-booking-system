document.addEventListener("DOMContentLoaded", () => {
  protectAdminPage();

  const tbody = document.getElementById("adminTableBody");
  const teacherFilter = document.getElementById("teacherFilter");
  const dateFilter = document.getElementById("dateFilter");
  const statusFilter = document.getElementById("statusFilter");
  let bookings = [];

  database.ref("bookings").on("value", (snapshot) => {
    bookings = [];
    if (snapshot.exists()) {
      snapshot.forEach((child) => bookings.push({ id: child.key, ...child.val() }));
    }
    render();
  });

  function render() {
    const teacher = teacherFilter.value.trim().toLowerCase();
    const date = dateFilter.value;
    const status = statusFilter.value;

    const filtered = bookings.filter((b) => {
      const teacherOk = !teacher || b.teacherName.toLowerCase().includes(teacher);
      const dateOk = !date || b.date === date;
      const statusOk = !status || b.status === status;
      return teacherOk && dateOk && statusOk;
    });

    tbody.innerHTML = "";
    if (filtered.length === 0) {
      tbody.innerHTML = `<tr><td colspan="9">No bookings found</td></tr>`;
      return;
    }

    filtered.forEach((b) => {
      tbody.innerHTML += `
        <tr>
          <td>${b.studentName}</td>
          <td>${b.class}</td>
          <td>${b.rollNo}</td>
          <td>${b.teacherName}</td>
          <td>${b.date}</td>
          <td>${b.time}</td>
          <td><span class="badge ${b.status.toLowerCase()}">${b.status}</span></td>
          <td>${b.userEmail || "-"}</td>
          <td>
            <button class="small-btn approve" onclick="updateStatus('${b.id}', 'Approved')">Approve</button>
            <button class="small-btn cancel" onclick="updateStatus('${b.id}', 'Cancelled')">Cancel</button>
          </td>
        </tr>`;
    });
  }

  teacherFilter.addEventListener("input", render);
  dateFilter.addEventListener("change", render);
  statusFilter.addEventListener("change", render);
});

function updateStatus(id, status) {
  database.ref(`bookings/${id}`).update({ status })
    .catch((error) => alert(error.message));
}
