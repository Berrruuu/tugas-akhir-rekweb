import { useEffect, useState } from "react";
import api from "../services/api" // pastikan ini axios instance kamu

function Siswa() {
  const [siswa, setSiswa] = useState([]);
  const [form, setForm] = useState({
    nama: "",
    nis: "",
    alamat: "",
  });
  const [editId, setEditId] = useState(null);

  // =============================
  // FETCH DATA
  // =============================
  const fetchSiswa = async () => {
    const res = await api.get("/siswa/read");
    setSiswa(res.data);
  };

  useEffect(() => {
    fetchSiswa();
  }, []);

  // =============================
  // HANDLE INPUT
  // =============================
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // =============================
  // TAMBAH / UPDATE
  // =============================
  const handleSubmit = async () => {
    if (!form.nama || !form.nis || !form.alamat) {
      alert("Semua field wajib diisi!");
      return;
    }

    if (editId) {
      await api.post("/siswa/update", {
        id: editId,
        ...form,
      });
      setEditId(null);
    } else {
      await api.post("/siswa/create", form);
    }

    setForm({ nama: "", nis: "", alamat: "" });
    fetchSiswa();
  };

  // =============================
  // EDIT
  // =============================
  const handleEdit = (s) => {
    setForm({
      nama: s.nama,
      nis: s.nis,
      alamat: s.alamat,
    });
    setEditId(s.id);
  };

  // =============================
  // DELETE
  // =============================
  const handleDelete = async (id) => {
    if (!window.confirm("Yakin hapus data ini?")) return;
    await api.post("/siswa/delete", { id });
    fetchSiswa();
  };

  return (
    <div>
      <h2>📘 Data Siswa</h2>

      {/* FORM */}
      <div style={formBox}>
        <input
          type="text"
          name="nama"
          placeholder="Nama"
          value={form.nama}
          onChange={handleChange}
        />
        <input
          type="text"
          name="nis"
          placeholder="NIS"
          value={form.nis}
          onChange={handleChange}
        />
        <input
          type="text"
          name="alamat"
          placeholder="Alamat"
          value={form.alamat}
          onChange={handleChange}
        />
        <button onClick={handleSubmit} style={btnPrimary}>
          {editId ? "Update" : "Tambah"}
        </button>
      </div>

      {/* TABLE */}
      <table border="1" cellPadding="10" cellSpacing="0" width="100%">
        <thead>
          <tr>
            <th>No</th>
            <th>Nama</th>
            <th>NIS</th>
            <th>Alamat</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {siswa.map((s, i) => (
            <tr key={s.id}>
              <td>{i + 1}</td>
              <td>{s.nama}</td>
              <td>{s.nis}</td>
              <td>{s.alamat}</td>
              <td align="center">
                <button style={btnEdit} onClick={() => handleEdit(s)}>
                  Edit
                </button>
                <button
                  style={btnDelete}
                  onClick={() => handleDelete(s.id)}
                >
                  Hapus
                </button>
              </td>
            </tr>
          ))}
          {siswa.length === 0 && (
            <tr>
              <td colSpan="5" align="center">
                Data kosong
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Siswa;

// =============================
// STYLE
// =============================
const formBox = {
  marginBottom: 20,
  display: "flex",
  gap: 10,
};

const btnPrimary = {
  background: "#2563eb",
  color: "#fff",
  border: "none",
  padding: "6px 12px",
  cursor: "pointer",
};

const btnEdit = {
  background: "#facc15",
  border: "none",
  padding: "5px 10px",
  marginRight: 5,
  cursor: "pointer",
};

const btnDelete = {
  background: "#dc2626",
  color: "#fff",
  border: "none",
  padding: "5px 10px",
  cursor: "pointer",
};
