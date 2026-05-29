import { useState } from "react";
import { ethers } from "ethers";

const tokenAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
const tokenABI = [
  "function balanceOf(address) view returns (uint256)"
];

export default function TokenBalance({ account }) {
  const [balance, setBalance] = useState("0");

  async function getBalance() {
    if (!account) return;

    const provider = new ethers.BrowserProvider(window.ethereum);
    const contract = new ethers.Contract(tokenAddress, tokenABI, provider);

    const bal = await contract.balanceOf(account);

    setBalance(ethers.formatUnits(bal, 18));
  }

  return (
    <div>
      <button onClick={getBalance}>
        Get UYA Balance
      </button>

      <p>Balance: {balance} UYA</p>
    </div>
  );
}