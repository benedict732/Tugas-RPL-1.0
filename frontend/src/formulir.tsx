import { useState, useEffect } from "react";

const Formulir = ({ onBack, onSuccess }: any) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState("Pilih Jenis Masalah");
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [isiLaporan, setIsiLaporan] = useState("");
  const [kategoriList, setKategoriList] = useState([]);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    fetch("http://localhost:8080/api/kategori")
      .then((res) => res.json())
      .then((data) => setKategoriList(data))
      .catch((err) => console.error("Gagal load kategori:", err));
  }, []);

  const handleKirim = async () => {
    if (!selectedId || !isiLaporan.trim()) {
      alert("Harap pilih kategori dan isi deskripsi!");
      return;
    }
    try {
      const response = await fetch("http://localhost:8080/api/laporan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          idUser: Number(user?.idUser),
          idKategori: Number(selectedId),
          isiLaporan: isiLaporan,
        }),
      });
      if (response.ok) {
        alert("Laporan berhasil dikirim!");
        onSuccess();
      }
    } catch (error) {
      console.error(error);
    }
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    marginBottom: "8px",
    fontWeight: "bold",
    fontSize: "16px",
    textAlign: "left",
  };

  const rowStyle: React.CSSProperties = {
    marginBottom: "20px",
    width: "100%",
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
          top: "30px",
          left: "40px",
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
          padding: "40px 50px",
          borderRadius: "20px",
          width: "550px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "35px",
            fontSize: "24px",
            fontWeight: "bold",
          }}
        >
          Formulir Pengaduan Masalah
        </h2>

        {/* 1. NAMA (Label di Atas, Input di Bawah) */}
        <div style={rowStyle}>
          <label style={labelStyle}>Nama</label>
          <input
            type="text"
            value={user?.namaLengkap || ""}
            readOnly
            style={{
              width: "100%",
              padding: "12px 20px",
              backgroundColor: "#f5f5f5",
              border: "1px solid #ccc",
              borderRadius: "10px",
              boxSizing: "border-box",
              outline: "none",
              color: "#555",
            }}
          />
        </div>

        {/* 2. KATEGORI (Label di Atas, Custom Dropdown di Bawah) */}
        <div style={rowStyle}>
          <label style={labelStyle}>Kategori</label>
          <div style={{ position: "relative" }}>
            <div
              onClick={() => setIsOpen(!isOpen)}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "12px 20px",
                backgroundColor: "#f5f5f5",
                border: "1px solid #ccc",
                borderRadius: "10px",
                cursor: "pointer",
              }}
            >
              <span style={{ color: selectedId ? "black" : "#999" }}>
                {selected}
              </span>
              <span style={{ fontSize: "18px" }}>🔍</span>
            </div>

            {isOpen && (
              <div
                style={{
                  position: "absolute",
                  top: "55px",
                  width: "100%",
                  backgroundColor: "white",
                  border: "1px solid #ccc",
                  borderRadius: "10px",
                  zIndex: 100,
                  boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
                  maxHeight: "150px",
                  overflowY: "auto",
                }}
              >
                {kategoriList.map((kat: any) => (
                  <div
                    key={kat.idKategori}
                    onClick={() => {
                      setSelected(kat.namaKategori);
                      setSelectedId(kat.idKategori);
                      setIsOpen(false);
                    }}
                    style={{
                      padding: "12px 20px",
                      cursor: "pointer",
                      borderBottom: "1px solid #eee",
                    }}
                    onMouseOver={(e) =>
                      (e.currentTarget.style.backgroundColor = "#f0f0f0")
                    }
                    onMouseOut={(e) =>
                      (e.currentTarget.style.backgroundColor = "transparent")
                    }
                  >
                    {kat.namaKategori}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* 3. DESKRIPSI (Label di Atas, Textarea di Bawah) */}
        <div style={rowStyle}>
          <label style={labelStyle}>Deskripsi Masalah</label>
          <textarea
            value={isiLaporan}
            onChange={(e) => setIsiLaporan(e.target.value)}
            placeholder="Tuliskan detail laporan Anda di sini..."
            style={{
              width: "100%",
              height: "140px",
              padding: "15px",
              backgroundColor: "#f5f5f5",
              border: "1px solid #ccc",
              borderRadius: "10px",
              outline: "none",
              resize: "none",
              fontSize: "14px",
              boxSizing: "border-box",
            }}
          />
        </div>

        {/* 4. TOMBOL KIRIM */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginTop: "10px",
          }}
        >
          <button
            onClick={handleKirim}
            style={{
              backgroundColor: "#0055ff",
              color: "white",
              padding: "12px 60px",
              borderRadius: "30px",
              border: "none",
              fontWeight: "bold",
              fontSize: "16px",
              cursor: "pointer",
              boxShadow: "0 4px 10px rgba(0,85,255,0.3)",
            }}
          >
            Kirim Laporan
          </button>
        </div>
      </div>
    </div>
  );
};

export default Formulir;
