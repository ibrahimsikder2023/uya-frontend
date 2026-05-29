import { useState } from "react";

export default function WalletButton() {
  const [account, setAccount] = useState("");

  async function connectWallet() {
    if (!window.ethereum) {
      alert("Install MetaMask");
      return;
    }

    const accounts = await window.ethereum.request({
      method: "eth_requestAccounts",
    });

    setAccount(accounts[0]);
  }

  return (
    <div>
      <button onClick={connectWallet}>
        Connect Wallet
      </button>

      {account && (
        <p>Connected: {account}</p>
      )}
    </div>
  );
}