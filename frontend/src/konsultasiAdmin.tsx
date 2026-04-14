import { useEffect, useState } from "react";

const KonsultasiAdmin = ({ onBack, onSelect }: any) => {
  const [listLaporan, setListLaporan] = useState([]);
  const [adminName, setAdminName] = useState("Admin");

  useEffect(() => {
    // 1. Ambil Nama Admin dari LocalStorage
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const user = JSON.parse(storedUser);
      setAdminName(user.namaLengkap);
    }

    // 2. Ambil Data Laporan dari Backend (Gunakan Port 8080)
    fetch("http://localhost:8080/api/laporan-all")
      .then((res) => res.json())
      .then((data) => setListLaporan(data))
      .catch((err) => console.error("Gagal ambil data:", err));
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Selesai":
        return "#2ecc71"; // Hijau
      case "Diproses":
        return "#f1c40f"; // Kuning
      case "Terkirim":
        return "#0055ff"; // Biru
      default:
        return "#0055ff";
    }
  };

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        backgroundColor: "#efefef",
        padding: "40px",
        boxSizing: "border-box",
        fontFamily: "sans-serif",
        overflowY: "auto",
        position: "relative", // Penting untuk posisi tombol absolute
      }}
    >
      {/* 🔴 TOMBOL KEMBALI DIUBAH MENJADI ← AGAR KONSISTEN SESUAI PERMINTAAN */}
      <button
        onClick={onBack}
        style={{
          position: "absolute",
          top: "20px",
          left: "40px",
          background: "none",
          border: "none",
          fontSize: "45px", // Ukuran besar sesuai desain
          cursor: "pointer",
          color: "black",
          fontWeight: "bold", // Agar lebih tebal
        }}
      >
        ←
      </button>

      <div
        style={{
          maxWidth: "800px",
          margin: "0 auto",
          textAlign: "left",
          marginTop: "30px",
        }}
      >
        <p
          style={{
            fontSize: "24px",
            fontWeight: "bold",
            marginBottom: "40px",
            paddingLeft: "10px",
          }}
        >
          👤 {adminName}
        </p>
        <h2
          style={{
            color: "#3f4079",
            borderBottom: "2px solid #3f4079",
            display: "inline-block",
            paddingBottom: "5px",
            marginBottom: "30px",
            marginLeft: "10px",
          }}
        >
          Daftar Laporan Siswa
        </h2>

        <div
          style={{
            backgroundColor: "white",
            borderRadius: "30px",
            padding: "35px",
            boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1.5fr 1fr 1fr",
              color: "#aaa",
              marginBottom: "15px",
              textAlign: "center",
            }}
          >
            <span>Tanggal & nama pelapor</span>
            <span>Jenis</span>
            <span>Status</span>
          </div>

          {listLaporan.map((lapor: any) => (
            <div
              key={lapor.idLaporan}
              onClick={() => {
                localStorage.setItem("selectedLaporanId", lapor.idLaporan);
                onSelect();
              }}
              style={{
                display: "grid",
                gridTemplateColumns: "1.5fr 1fr 1fr",
                backgroundColor: "#add8e6",
                padding: "20px",
                borderLeft: "8px solid #0055ff",
                cursor: "pointer",
                alignItems: "center",
                borderRadius: "5px",
                marginBottom: "15px",
                boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
              }}
            >
              <div style={{ textAlign: "left" }}>
                <div style={{ fontWeight: "bold" }}>
                  {new Date(lapor.tglLaporan).toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </div>
                <div style={{ fontSize: "14px", color: "#666" }}>
                  {lapor.namaLengkap}
                </div>
              </div>
              <span style={{ fontWeight: "bold", textAlign: "center" }}>
                {lapor.namaKategori}
              </span>
              <div style={{ display: "flex", justifyContent: "center" }}>
                <span
                  style={{
                    backgroundColor: getStatusColor(lapor.statusLaporan),
                    color: "white",
                    padding: "8px 20px",
                    borderRadius: "20px",
                    fontWeight: "bold",
                    fontSize: "12px",
                  }}
                >
                  {lapor.statusLaporan}
                </span>
              </div>
            </div>
          ))}

          {listLaporan.length === 0 && (
            <p style={{ textAlign: "center", color: "#aaa" }}>
              Belum ada laporan.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default KonsultasiAdmin;
