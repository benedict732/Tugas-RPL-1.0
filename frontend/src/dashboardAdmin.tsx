import { useEffect, useState } from "react";

const DashboardAdmin = ({ onGoToList }: any) => {
  const [adminName, setAdminName] = useState("Admin");

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const user = JSON.parse(storedUser);
      setAdminName(user.namaLengkap);
    }
  }, []);

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        fontFamily: "sans-serif",
        backgroundColor: "white",
      }}
    >
      <nav
        style={{
          width: "100%",
          height: "70px",
          borderBottom: "3px solid black",
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-end",
          padding: "0 40px",
          boxSizing: "border-box",
        }}
      >
        <span style={{ fontWeight: "bold", fontSize: "18px" }}>
          👤 {adminName}
        </span>
      </nav>

      <div
        style={{
          width: "100%",
          height: "400px",
          background: "linear-gradient(to bottom, #000080, #0000ff)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          color: "white",
        }}
      >
        <h1 style={{ fontSize: "40px", margin: "0" }}>
          Sistem Pelaporan Masalah
        </h1>
        <h2
          style={{
            fontSize: "22px",
            margin: "10px 0 30px",
            fontWeight: "normal",
          }}
        >
          SMP Tridharma Manado
        </h2>

        <button
          onClick={onGoToList}
          style={{
            backgroundColor: "#87ceeb",
            color: "white",
            border: "none",
            padding: "12px 40px",
            borderRadius: "25px",
            fontSize: "18px",
            fontWeight: "bold",
            cursor: "pointer",
            boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
          }}
        >
          Lihat laporan
        </button>
      </div>

      <div style={{ padding: "40px", textAlign: "center" }}>
        <p style={{ color: "#666" }}>
          Selamat bekerja, pastikan semua laporan siswa ditindaklanjuti tepat
          waktu.
        </p>
      </div>
    </div>
  );
};

export default DashboardAdmin;
