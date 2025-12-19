import { useEffect, useState } from "react";
import api from "../services/api";

export default function Kelas() {
  const [kelas, setKelas] = useState([]);
  const [form, setForm] = useState({
    nama_kelas: "",
    wali_kelas: "",
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    api.get("/kelas/read")
      .then(res => setKelas(res.data))
      .catch(err => console.log(err));
  };

  const handleSubmit = () => {
    if (!form.nama_kelas || !form.wali_kelas) return;

    api.post("/kelas/create", form).then(() => {
      setForm({ nama_kelas: "", wali_kelas: "" });
      loadData();
    });
  };

  const handleDelete = (id) => {
    if (!confirm("Yakin hapus data kelas?")) return;

    api.post("/kelas/delete", { id }).then(() => {
      loadData();
    });
  };

  return (
    <div>
      <h2>Data Kelas</h2>

      <div className="form" style={{ gridTemplateColumns: "1fr 1fr auto" }}>
        <input
          placeholder="Nama Kelas"
          value={form.nama_kelas}
          onChange={e => setForm({ ...form, nama_kelas: e.target.value })}
        />
        <input
          placeholder="Wali Kelas"
          value={form.wali_kelas}
          onChange={e => setForm({ ...form, wali_kelas: e.target.value })}
        />
        <button onClick={handleSubmit}>Tambah</button>
      </div>

      {kelas.map(k => (
        <div key={k.id} className="list-item">
          <div>
            <strong>{k.nama_kelas}</strong><br />
            Wali Kelas: {k.wali_kelas}
          </div>
          <div className="actions">
            <button className="delete" onClick={() => handleDelete(k.id)}>
              Hapus
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
