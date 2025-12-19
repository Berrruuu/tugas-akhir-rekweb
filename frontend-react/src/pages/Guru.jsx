import { useEffect, useState } from "react";
import api from "../services/api";

export default function Guru() {
  const [guru, setGuru] = useState([]);
  const [form, setForm] = useState({
    nama: "",
    mapel: "",
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    api.get("/guru/read")
      .then(res => setGuru(res.data))
      .catch(err => console.log(err));
  };

  const handleSubmit = () => {
    if (!form.nama || !form.mapel) return;

    api.post("/guru/create", form).then(() => {
      setForm({ nama: "", mapel: "" });
      loadData();
    });
  };

  const handleDelete = (id) => {
    if (!confirm("Yakin hapus data guru?")) return;

    api.post("/guru/delete", { id }).then(() => {
      loadData();
    });
  };

  return (
    <div>
      <h2>Data Guru</h2>

      <div className="form" style={{ gridTemplateColumns: "1fr 1fr auto" }}>
        <input
          placeholder="Nama Guru"
          value={form.nama}
          onChange={e => setForm({ ...form, nama: e.target.value })}
        />
        <input
          placeholder="Mata Pelajaran"
          value={form.mapel}
          onChange={e => setForm({ ...form, mapel: e.target.value })}
        />
        <button onClick={handleSubmit}>Tambah</button>
      </div>

      {guru.map(g => (
        <div key={g.id} className="list-item">
          <div>
            <strong>{g.nama}</strong><br />
            Mapel: {g.mapel}
          </div>
          <div className="actions">
            <button className="delete" onClick={() => handleDelete(g.id)}>
              Hapus
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
