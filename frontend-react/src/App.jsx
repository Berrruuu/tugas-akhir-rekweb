import { useState } from "react";
import Login from "./pages/Login_temp";
import Siswa from "./pages/Siswa";
import Guru from "./pages/Guru";
import Kelas from "./pages/Kelas";
import "./App.css";

function App() {
  const [loggedIn, setLoggedIn] = useState(!!localStorage.getItem("token"));
  const [page, setPage] = useState("siswa");

  const handleLogout = () => {
    localStorage.clear();
    setLoggedIn(false);
  };

  if (!loggedIn) return <Login onLogin={() => setLoggedIn(true)} />;

  return (
    <div className="layout">
      {/* HEADER */}
      <header className="header">
        <h2>📊 Dashboard</h2>
        <button className="logout" onClick={handleLogout}>Logout</button>
      </header>

      {/* NAV */}
      <nav className="nav">
        <button className={page==="siswa" ? "active" : ""} onClick={()=>setPage("siswa")}>Siswa</button>
        <button className={page==="guru" ? "active" : ""} onClick={()=>setPage("guru")}>Guru</button>
        <button className={page==="kelas" ? "active" : ""} onClick={()=>setPage("kelas")}>Kelas</button>
      </nav>

      {/* CONTENT */}
      <main className="content">
      <div className="content-center">
        {page === "siswa" && <Siswa />}
        {page === "guru" && <Guru />}
        {page === "kelas" && <Kelas />}
      </div>
    </main>
    </div>
  );
}

export default App;
