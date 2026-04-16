import { useState } from "react";
import Login from "./login";
import Register from "./register";
import Dashboard from "./dashboard";
import Konsultasi from "./konsultasi";
import Formulir from "./formulir";
import DetailLaporan from "./detailLaporan";
import DashboardAdmin from "./dashboardAdmin";
import KonsultasiAdmin from "./konsultasiAdmin";
import DetailLaporanAdmin from "./detailLaporanAdmin";

function App() {
  const [page, setPage] = useState<string>("login");
  const [role, setRole] = useState<"user" | "admin">("user");

  // Perbaikan: Menerima role langsung dari response backend di login.tsx
  const handleLogin = (userRole: string) => {
    if (userRole === "admin") {
      setRole("admin");
      setPage("dashboardAdmin");
    } else {
      setRole("user");
      setPage("dashboard");
    }
  };

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        backgroundColor: "#efefef",
        overflow: "hidden",
      }}
    >
      {/* 1. AUTHENTICATION (Login & Register) */}
      {page === "login" && (
        <Login
          onSwitchPage={() => setPage("register")}
          onLoginSuccess={handleLogin}
        />
      )}
      {page === "register" && (
        <Register onSwitchPage={() => setPage("login")} />
      )}

      {/* 2. POV SISWA (Dashboard, Formulir, Konsultasi Siswa) */}
      {role === "user" && (
        <>
          {page === "dashboard" && (
            <Dashboard
              onGoToKonsultasi={() => setPage("konsultasi")}
              onGoToFormulir={() => setPage("formulir")}
            />
          )}
          {page === "konsultasi" && (
            <Konsultasi
              onBack={() => setPage("dashboard")}
              onSelectReport={() => setPage("detailLaporan")}
            />
          )}
          {page === "formulir" && (
            <Formulir
              onBack={() => setPage("dashboard")}
              onSuccess={() => setPage("konsultasi")}
            />
          )}
          {page === "detailLaporan" && (
            <DetailLaporan onBack={() => setPage("konsultasi")} />
          )}
        </>
      )}

      {/* 3. POV ADMIN (Dashboard Admin, List Laporan, Detail Laporan) */}
      {role === "admin" && (
        <>
          {page === "dashboardAdmin" && (
            <DashboardAdmin onGoToList={() => setPage("konsultasiAdmin")} />
          )}
          {page === "konsultasiAdmin" && (
            <KonsultasiAdmin
              onBack={() => setPage("dashboardAdmin")}
              onSelect={() => setPage("detailAdmin")}
            />
          )}
          {page === "detailAdmin" && (
            <DetailLaporanAdmin onBack={() => setPage("konsultasiAdmin")} />
          )}
        </>
      )}
    </div>
  );
}

export default App;
