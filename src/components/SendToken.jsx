import { useState } from "react";
import { ethers } from "ethers";

const tokenAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
const tokenABI = [
  "function transfer(address to, uint amount) returns (bool)"
];

export default function SendToken() {
  const [to, setTo] = useState("");
  const [amount, setAmount] = useState("");

  async function send() {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();

    const contract = new ethers.Contract(tokenAddress, tokenABI, signer);

    const tx = await contract.transfer(
      to,
      ethers.parseUnits(amount, 18)
    );

    await tx.wait();

    alert("UYA Sent Successfully!");
  }

  return (
    <div>
      <input
        placeholder="Recipient Address"
        onChange={(e) => setTo(e.target.value)}
      />

      <input
        placeholder="Amount"
        onChange={(e) => setAmount(e.target.value)}
      />

      <button onClick={send}>
        Send UYA
      </button>
    </div>
  );
}