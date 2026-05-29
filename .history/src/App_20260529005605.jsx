import Login from "./auth/Login";

export default function App() {
  return (
    <div
      style={{
        background: "#0f172a",
        color: "white",
        minHeight: "100vh",
        padding: "40px",
      }}
    >
      <h1>UYA Wallet Login</h1>

      <Login />
    </div>
  );
}