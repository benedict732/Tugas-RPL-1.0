import React, { useState } from "react";

interface LoginProps {
  onSwitchPage: () => void;
  onLoginSuccess: (role: string) => void;
}

const Login = ({ onSwitchPage, onLoginSuccess }: LoginProps) => {
  const [nama, setNama] = useState("");
  const [pass, setPass] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8080/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: nama,
          password: pass,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("user", JSON.stringify(data.user));
        onLoginSuccess(data.user.role);
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Koneksi gagal! Pastikan terminal backend (Port 8080) jalan.");
    }
  };

  const groupStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    backgroundColor: "white",
    borderRadius: "12px",
    padding: "10px 15px",
    marginBottom: "15px",
  };

  const inputStyle: React.CSSProperties = {
    border: "none",
    outline: "none",
    marginLeft: "10px",
    flex: 1,
    fontSize: "16px",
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
        <h2 style={{ color: "#24146b", marginBottom: "5px" }}>
          SELAMAT DATANG
        </h2>
        <p style={{ color: "#333", fontSize: "14px", marginBottom: "30px" }}>
          Silakan masuk ke akun Anda
        </p>

        <form onSubmit={handleLogin}>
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
              cursor: "pointer",
            }}
          >
            Masuk
          </button>
        </form>

        <p style={{ color: "black", marginTop: "15px", fontSize: "14px" }}>
          Belum punya akun?
        </p>
        <p
          onClick={onSwitchPage}
          style={{
            cursor: "pointer",
            color: "blue",
            marginTop: "5px",
            fontSize: "14px",
            textDecoration: "underline",
            fontWeight: "bold",
          }}
        >
          Daftar di sini
        </p>
      </div>
    </div>
  );
};

export default Login;
