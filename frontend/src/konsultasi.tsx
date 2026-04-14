import React, { useEffect, useState } from "react";

interface KonsultasiProps {
  onBack: () => void;
  onSelectReport: () => void;
}

const Konsultasi: React.FC<KonsultasiProps> = ({ onBack, onSelectReport }) => {
  const [riwayat, setRiwayat] = useState([]);
  const [userData, setUserData] = useState({ nama: "-", gender: "-" });
  const [loading, setLoading] = useState(true); // Tambahkan status loading

  useEffect(() => {
    // 1. Ambil data profil dari login dengan proteksi try-catch
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        const user = JSON.parse(storedUser);
        setUserData({
          nama: user.namaLengkap || "User",
          gender: user.jenisKelamin || "-",
        });

        // 2. Ambil riwayat laporan KHUSUS siswa ini saja
        if (user.idUser) {
          fetch(`http://localhost:8080/api/laporan/user/${user.idUser}`)
            .then((res) => {
              if (!res.ok) throw new Error("Gagal mengambil data");
              return res.json();
            })
            .then((data) => {
              setRiwayat(data);
              setLoading(false);
            })
            .catch((err) => {
              console.error("Gagal ambil riwayat:", err);
              setLoading(false);
            });
        }
      } catch (error) {
        console.error("Error parsing user data:", error);
        setLoading(false);
      }
    } else {
      setLoading(false);
    }
  }, []);

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        backgroundColor: "#efefef",
        display: "flex",
        flexDirection: "column",
        fontFamily: "sans-serif",
        overflow: "hidden",
      }}
    >
      <nav
        style={{
          width: "100%",
          height: "70px",
          backgroundColor: "white",
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
          padding: "0 60px",
          borderBottom: "3px solid black",
          boxSizing: "border-box",
        }}
      >
        <button
          onClick={onBack}
          style={{
            background: "none",
            border: "none",
            fontWeight: "bold",
            fontSize: "20px",
            marginLeft: "40px",
            cursor: "pointer",
          }}
        >
          Beranda
        </button>
        <button
          style={{
            background: "none",
            border: "none",
            fontWeight: "bold",
            fontSize: "20px",
            marginLeft: "40px",
            cursor: "default", // Bukan tombol aksi di halaman ini
          }}
        >
          Konsultasi
        </button>
      </nav>

      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-start",
          paddingTop: "50px",
          overflowY: "auto",
        }}
      >
        <div style={{ width: "100%", maxWidth: "800px", padding: "0 20px" }}>
          <p style={{ fontSize: "24px", fontWeight: "bold", margin: "5px 0" }}>
            {userData.nama}
          </p>
          <p style={{ fontSize: "24px", fontWeight: "bold", margin: "20px 0" }}>
            {userData.gender}
          </p>
          <p
            style={{
              fontSize: "24px",
              fontWeight: "bold",
              marginTop: "25px",
              marginBottom: "15px",
            }}
          >
            Riwayat Laporan
          </p>

          <div
            style={{
              backgroundColor: "white",
              borderRadius: "30px",
              padding: "35px",
              boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
              marginBottom: "50px",
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                color: "#aaa",
                marginBottom: "15px",
                textAlign: "center",
                fontSize: "18px",
              }}
            >
              <span>Tanggal</span>
              <span>Jenis</span>
              <span>Status</span>
            </div>

            {loading ? (
              <p style={{ textAlign: "center", color: "#888" }}>
                Memuat data...
              </p>
            ) : riwayat.length > 0 ? (
              riwayat.map((lapor: any) => (
                <div
                  key={lapor.idLaporan}
                  onClick={() => {
                    localStorage.setItem("selectedLaporanId", lapor.idLaporan);
                    onSelectReport();
                  }}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr 1fr",
                    backgroundColor: "#add8e6",
                    padding: "20px",
                    borderLeft: "8px solid #0055ff",
                    cursor: "pointer",
                    alignItems: "center",
                    textAlign: "center",
                    borderRadius: "4px",
                    marginBottom: "10px",
                    transition: "transform 0.2s", // Sedikit efek halus saat diklik
                  }}
                  onMouseOver={(e) =>
                    (e.currentTarget.style.transform = "scale(1.01)")
                  }
                  onMouseOut={(e) =>
                    (e.currentTarget.style.transform = "scale(1)")
                  }
                >
                  <span style={{ fontWeight: "bold" }}>
                    {new Date(lapor.tglLaporan).toLocaleDateString("id-ID", {
                      day: "2-digit",
                      month: "long",
                      year: "numeric",
                    })}
                  </span>
                  <span style={{ fontWeight: "bold" }}>
                    {lapor.namaKategori}
                  </span>
                  <div style={{ display: "flex", justifyContent: "center" }}>
                    <span
                      style={{
                        backgroundColor:
                          lapor.statusLaporan === "Selesai"
                            ? "#2ecc71"
                            : lapor.statusLaporan === "Proses"
                              ? "#f1c40f"
                              : "#0055ff",
                        color: "white",
                        padding: "8px 25px",
                        borderRadius: "20px",
                        fontWeight: "bold",
                        fontSize: "14px",
                        minWidth: "80px",
                      }}
                    >
                      {lapor.statusLaporan}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <p
                style={{ textAlign: "center", color: "#aaa", padding: "20px" }}
              >
                Belum ada laporan yang dikirim.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Konsultasi;
