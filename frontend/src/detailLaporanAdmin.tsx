import React, { useEffect, useState } from "react";

const DetailLaporanAdmin = ({ onBack }: any) => {
  const [detail, setDetail] = useState<any>(null);
  const [adminId, setAdminId] = useState<number | null>(null);
  const [komentarList, setKomentarList] = useState<any[]>([]);
  const [inputKomentar, setInputKomentar] = useState("");

  const idLaporanRaw = localStorage.getItem("selectedLaporanId");
  const idLaporan = idLaporanRaw ? idLaporanRaw.replace(/[^0-9]/g, "") : null;

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const user = JSON.parse(storedUser);
      setAdminId(Number(user.idUser)); // Pastikan dalam bentuk Number untuk perbandingan ID
    }

    if (idLaporan) {
      fetchDetail();
      fetchKomentar();
      const interval = setInterval(fetchKomentar, 3000);
      return () => clearInterval(interval);
    }
  }, [idLaporan]);

  const fetchDetail = () => {
    fetch(`http://localhost:8080/api/laporan/detail/${idLaporan}`)
      .then((res) => res.json())
      .then((data) => setDetail(data))
      .catch((err) => console.error("Error Detail:", err));
  };

  const fetchKomentar = () => {
    fetch(`http://localhost:8080/api/komentar/${idLaporan}`)
      .then((res) => res.json())
      .then((data) => setKomentarList(data))
      .catch((err) => console.error("Error Chat:", err));
  };

  const handleStatusChange = async (
    e: React.ChangeEvent<HTMLSelectElement>,
  ) => {
    const statusBaru = e.target.value;
    try {
      await fetch(`http://localhost:8080/api/laporan/status/${idLaporan}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: statusBaru }),
      });
      fetchDetail();
    } catch (error) {
      console.error(error);
    }
  };

  const handleKirimKomentar = async () => {
    if (!inputKomentar.trim()) return;
    try {
      await fetch("http://localhost:8080/api/komentar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          idLaporan: idLaporan,
          idUser: adminId,
          isiKomentar: inputKomentar, // Variabel yang diterima Backend
        }),
      });
      setInputKomentar("");
      fetchKomentar();
    } catch (error) {
      console.error(error);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Selesai":
        return "#2ecc71";
      case "Diproses":
        return "#f1c40f";
      case "Terkirim":
        return "#0055ff";
      default:
        return "#0055ff";
    }
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontWeight: "bold",
    marginBottom: "8px",
    fontSize: "14px",
    textAlign: "left",
  };
  const boxStyle: React.CSSProperties = {
    width: "100%",
    padding: "12px",
    backgroundColor: "#f5f5f5",
    border: "1px solid #ccc",
    borderRadius: "8px",
    marginBottom: "15px",
    fontSize: "14px",
    boxSizing: "border-box",
  };

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        backgroundColor: "#efefef",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "sans-serif",
      }}
    >
      <button
        onClick={onBack}
        style={{
          position: "absolute",
          top: "20px",
          left: "30px",
          background: "none",
          border: "none",
          fontSize: "40px",
          cursor: "pointer",
        }}
      >
        ←
      </button>

      <div
        style={{
          backgroundColor: "white",
          padding: "30px",
          borderRadius: "15px",
          width: "500px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "25px" }}>
          Detail Laporan (Admin)
        </h2>

        <label style={labelStyle}>Nama Pelapor</label>
        <div style={boxStyle}>{detail?.namaLengkap || "..."}</div>

        <label style={labelStyle}>Kategori</label>
        <div style={boxStyle}>{detail?.namaKategori || "..."}</div>

        <label style={labelStyle}>Deskripsi Masalah</label>
        <div style={{ ...boxStyle, minHeight: "80px" }}>
          {detail?.isiLaporan || "..."}
        </div>

        <label style={labelStyle}>Status</label>
        <div
          style={{
            display: "flex",
            justifyContent: "flex-start",
            marginBottom: "15px",
          }}
        >
          <div style={{ position: "relative", width: "140px" }}>
            <select
              value={detail?.statusLaporan || "Terkirim"}
              onChange={handleStatusChange}
              style={{
                width: "100%",
                padding: "10px 30px 10px 15px",
                backgroundColor: getStatusColor(detail?.statusLaporan),
                color: "white",
                fontWeight: "bold",
                cursor: "pointer",
                border: "none",
                borderRadius: "20px",
                appearance: "none",
                fontSize: "14px",
              }}
            >
              <option
                value="Terkirim"
                style={{ color: "black", backgroundColor: "white" }}
              >
                Terkirim
              </option>
              <option
                value="Diproses"
                style={{ color: "black", backgroundColor: "white" }}
              >
                Diproses
              </option>
              <option
                value="Selesai"
                style={{ color: "black", backgroundColor: "white" }}
              >
                Selesai
              </option>
            </select>
            <span
              style={{
                position: "absolute",
                right: "12px",
                top: "50%",
                transform: "translateY(-50%)",
                color: "white",
                pointerEvents: "none",
                fontSize: "12px",
              }}
            >
              ▼
            </span>
          </div>
        </div>

        <hr style={{ margin: "10px 0 20px", border: "0.5px solid #eee" }} />

        <label style={labelStyle}>Komunikasi Admin & Siswa</label>
        <div
          style={{
            height: "120px",
            overflowY: "auto",
            backgroundColor: "#fafafa",
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #ddd",
            marginBottom: "15px",
          }}
        >
          {komentarList.map((chat, idx) => (
            <div
              key={idx}
              style={{
                marginBottom: "8px",
                textAlign: chat.idUser === adminId ? "right" : "left",
              }}
            >
              <span
                style={{
                  fontSize: "10px",
                  fontWeight: "bold",
                  display: "block",
                }}
              >
                {chat.idUser === adminId ? "Anda (Admin)" : chat.namaLengkap}
              </span>
              <div
                style={{
                  display: "inline-block",
                  padding: "6px 12px",
                  borderRadius: "10px",
                  backgroundColor: chat.idUser === adminId ? "#0055ff" : "#eee",
                  color: chat.idUser === adminId ? "white" : "black",
                  fontSize: "13px",
                }}
              >
                {/* Perbaikan Utama: Membaca properti isiPesan atau isiKomentar */}
                {chat.isiPesan || chat.isiKomentar}
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", gap: "10px" }}>
          <input
            type="text"
            placeholder="Kirim pesan ke siswa..."
            value={inputKomentar}
            onChange={(e) => setInputKomentar(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleKirimKomentar()}
            style={{
              flex: 1,
              padding: "10px",
              borderRadius: "20px",
              border: "1px solid #ccc",
              outline: "none",
            }}
          />
          <button
            onClick={handleKirimKomentar}
            style={{
              backgroundColor: "#0055ff",
              color: "white",
              border: "none",
              borderRadius: "50%",
              width: "40px",
              height: "40px",
              cursor: "pointer",
            }}
          >
            ➤
          </button>
        </div>
      </div>
    </div>
  );
};

export default DetailLaporanAdmin;
