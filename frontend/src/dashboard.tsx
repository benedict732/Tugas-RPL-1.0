const Dashboard = ({ onGoToKonsultasi, onGoToFormulir }: any) => {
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
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
          padding: "0 60px",
          borderBottom: "3px solid black",
          boxSizing: "border-box",
        }}
      >
        <button
          style={{
            background: "none",
            border: "none",
            fontWeight: "bold",
            fontSize: "20px",
            marginLeft: "40px",
          }}
        >
          Beranda
        </button>
        <button
          onClick={onGoToKonsultasi}
          style={{
            background: "none",
            border: "none",
            fontWeight: "bold",
            fontSize: "20px",
            marginLeft: "40px",
            cursor: "pointer",
          }}
        >
          Konsultasi
        </button>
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
        <h1 style={{ fontSize: "45px", margin: "0" }}>
          Sistem Pelaporan Masalah
        </h1>
        <h2
          style={{
            fontSize: "24px",
            margin: "10px 0 30px",
            fontWeight: "normal",
          }}
        >
          SMP Tridharma Manado
        </h2>
        <button
          onClick={onGoToFormulir}
          style={{
            backgroundColor: "#87ceeb",
            color: "white",
            border: "none",
            padding: "12px 40px",
            borderRadius: "25px",
            fontSize: "18px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Laporkan sekarang!
        </button>
      </div>
    </div>
  );
};
export default Dashboard;
