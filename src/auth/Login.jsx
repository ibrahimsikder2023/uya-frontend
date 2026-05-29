import { useEffect, useState } from "react";

export default function Login() {
  const [wallet, setWallet] = useState("");

  useEffect(() => {
    const savedWallet = localStorage.getItem("wallet");

    if (savedWallet) {
      setWallet(savedWallet);
    }
  }, []);

  async function connectWallet() {
    if (!window.ethereum) {
      alert("Install MetaMask");
      return;
    }

    const accounts = await window.ethereum.request({
      method: "eth_requestAccounts",
    });

    setWallet(accounts[0]);

    localStorage.setItem("wallet", accounts[0]);
  }

  function logout() {
    localStorage.removeItem("wallet");
    setWallet("");
  }

  return (
    <div>
      {!wallet ? (
        <button onClick={connectWallet}>
          Login With MetaMask
        </button>
      ) : (
        <div>
          <h2>Wallet Connected</h2>

          <p>{wallet}</p>

          <button onClick={logout}>
            Logout
          </button>
        </div>
      )}
    </div>
  );
}