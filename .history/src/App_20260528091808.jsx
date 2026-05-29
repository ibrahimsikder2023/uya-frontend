import { useState } from "react";
import { ethers } from "ethers";
import { contractAddress, abi } from "./contract";

function App() {
  const [wallet, setWallet] = useState(null);
  const [balance, setBalance] = useState(null);

  async function connectWallet() {
    if (!window.ethereum) {
      alert("MetaMask not installed");
      return;
    }

    const accounts = await window.ethereum.request({
      method: "eth_requestAccounts",
    });

    setWallet(accounts[0]);
  }

  async function getBalance() {
    if (!wallet) return;

    const provider = new ethers.BrowserProvider(window.ethereum);
    const contract = new ethers.Contract(contractAddress, abi, provider);

    const bal = await contract.balanceOf(wallet);
    setBalance(bal.toString());
  }

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>UYA.io Token Dashboard</h1>

      {!wallet ? (
        <button onClick={connectWallet}>Connect Wallet</button>
      ) : (
        <>
          <p>Wallet: {wallet}</p>

          <button onClick={getBalance}>Get UYA Balance</button>

          {balance && <h2>Balance: {balance}</h2>}
        </>
      )}
    </div>
  );
}

export default App;