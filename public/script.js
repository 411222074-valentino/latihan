const API_URL = "http://localhost:3000/media";
const tableBody = document.getElementById("table-body");
const alertBox = document.getElementById("alert");

// ambil data media
async function loadData() {
  try {
    const res = await fetch(API_URL);
    const data = await res.json();
    tableBody.innerHTML = "";

    data.forEach((m) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${m.id_media}</td>
        <td>${m.judul}</td>
        <td>${m.tahun_rilis}</td>
        <td>${m.genre}</td>
        <td>${m.updated_by}</td>
        <td>${new Date(m.tanggal_perbarui).toLocaleString()}</td>
        <td><button class="btn btn-sm btn-info" onclick="fillForm(${m.id_media}, '${m.judul}', ${m.tahun_rilis}, '${m.genre}', '${m.updated_by}')">Edit</button></td>
      `;
      tableBody.appendChild(tr);
    });
  } catch (err) {
    console.error(err);
    showAlert("Gagal memuat data", "danger");
  }
}

// isi form saat tombol Edit diklik
function fillForm(id, judul, tahun, genre, updated_by) {
  document.getElementById("id_media").value = id;
  document.getElementById("judul").value = judul;
  document.getElementById("tahun_rilis").value = tahun;
  document.getElementById("genre").value = genre;
  document.getElementById("updated_by").value = updated_by;
  window.scrollTo(0, document.body.scrollHeight);
}

// kirim data update
document.getElementById("updateForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const id_media = document.getElementById("id_media").value;
  const judul = document.getElementById("judul").value;
  const tahun_rilis = document.getElementById("tahun_rilis").value;
  const genre = document.getElementById("genre").value;
  const updated_by = document.getElementById("updated_by").value;

  try {
    const res = await fetch(`${API_URL}/${id_media}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ judul, tahun_rilis, genre, updated_by }),
    });
    const data = await res.json();
    if (res.ok) {
      showAlert(data.message, "success");
      loadData();
    } else {
      showAlert(data.message, "danger");
    }
  } catch (err) {
    console.error(err);
    showAlert("Gagal memperbarui data", "danger");
  }
});

// tampilkan notifikasi
function showAlert(msg, type) {
  alertBox.className = `alert alert-${type}`;
  alertBox.textContent = msg;
  alertBox.classList.remove("d-none");
  setTimeout(() => alertBox.classList.add("d-none"), 3000);
}

document.addEventListener("DOMContentLoaded", loadData);
