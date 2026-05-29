import { useState } from "react";

function App() {
  const [wallet, setWallet] = useState(null);

  async function connectWallet() {
    if (!window.ethereum) {
      alert("MetaMask not installed!");
      return;
    }

    const accounts = await window.ethereum.request({
      method: "eth_requestAccounts",
    });

    setWallet(accounts[0]);
  }

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>UYA.io</h1>
      <h3>Web3 Blockchain Platform</h3>

      {wallet ? (
        <p>Connected: {wallet}</p>
      ) : (
        <button onClick={connectWallet} style={{ padding: "10px 20px" }}>
          Connect Wallet
        </button>
      )}
    </div>
  );
}

export default App;