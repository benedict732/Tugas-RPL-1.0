import React, { useState } from "react";

const Register = ({ onSwitchPage }: { onSwitchPage: () => void }) => {
  const [nama, setNama] = useState("");
  const [jenisKelamin, setJenisKelamin] = useState("");
  const [pass, setPass] = useState("");
  const [confirm, setConfirm] = useState("");

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    if (pass !== confirm) {
      alert("Password tidak cocok!");
      return;
    }

    try {
      const response = await fetch("http://localhost:8080/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          namaLengkap: nama,
          userPassword: pass,
          role: "user",
          jenisKelamin: jenisKelamin,
        }),
      });

      if (response.ok) {
        alert("Pendaftaran Berhasil! Silakan Login.");
        onSwitchPage();
      } else {
        const data = await response.json();
        alert("Gagal: " + data.error);
      }
    } catch (error) {
      console.error("Fetch Error:", error);
      alert("Koneksi ke server gagal.");
    }
  };

  const groupStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    backgroundColor: "white",
    borderRadius: "12px",
    padding: "10px 15px",
    marginBottom: "15px",
    width: "100%",
    boxSizing: "border-box",
  };

  const inputStyle: React.CSSProperties = {
    border: "none",
    outline: "none",
    marginLeft: "10px",
    flex: 1,
    fontSize: "16px",
    backgroundColor: "transparent",
  };

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#0072ff", // GANTI KE BIRU SOLID
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          width: "350px",
          background: "rgba(255, 255, 255, 0.4)",
          backdropFilter: "blur(10px)",
          padding: "40px",
          borderRadius: "20px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
          textAlign: "center",
        }}
      >
        <h2 style={{ color: "#24146b", marginBottom: "5px" }}>DAFTAR AKUN</h2>
        <p style={{ color: "#333", fontSize: "14px", marginBottom: "30px" }}>
          Buat akun untuk melapor
        </p>

        <form onSubmit={handleRegister}>
          <div style={groupStyle}>
            <span>👤</span>
            <input
              style={inputStyle}
              placeholder="Nama Lengkap"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              required
            />
          </div>

          <div style={groupStyle}>
            <span>🚻</span>
            <select
              style={{
                ...inputStyle,
                width: "100%",
                color: jenisKelamin ? "black" : "gray",
              }}
              value={jenisKelamin}
              onChange={(e) => setJenisKelamin(e.target.value)}
              required
            >
              <option value="" disabled>
                Pilih Jenis Kelamin
              </option>
              <option value="Laki-laki">Laki-laki</option>
              <option value="Perempuan">Perempuan</option>
            </select>
          </div>

          <div style={groupStyle}>
            <span>🔒</span>
            <input
              style={inputStyle}
              type="password"
              placeholder="Password"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              required
            />
          </div>

          <div style={groupStyle}>
            <span>🔒</span>
            <input
              style={inputStyle}
              type="password"
              placeholder="Konfirmasi Password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            style={{
              width: "100%",
              height: "50px",
              background: "#24146b",
              color: "white",
              border: "none",
              borderRadius: "12px",
              fontWeight: "bold",
              marginTop: "15px",
              cursor: "pointer",
            }}
          >
            Daftar
          </button>
        </form>

        <p style={{ fontSize: "14px", marginTop: "20px", color: "#333" }}>
          Sudah memiliki akun?{" "}
          <span
            onClick={onSwitchPage}
            style={{
              color: "blue",
              cursor: "pointer",
              textDecoration: "underline",
              fontWeight: "bold",
            }}
          >
            Masuk di sini
          </span>
        </p>
      </div>
    </div>
  );
};

export default Register;
