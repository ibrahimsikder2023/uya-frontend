import { useState } from "react";
import WalletButton from "./components/WalletButton";
import TokenBalance from "./components/TokenBalance";
import SendToken from "./components/SendToken";

export default function App() {
  const [account, setAccount] = useState("");

  return (
    <div className="min-h-screen bg-slate-900 text-white p-6">
      
      <div className="max-w-4xl mx-auto">

        <h1 className="text-4xl font-bold mb-8">
          UYA Web3 Dashboard
        </h1>

        <div className="bg-slate-800 p-6 rounded-2xl mb-6 shadow-lg">
          <WalletButton setAccount={setAccount} />
        </div>

        <div className="bg-slate-800 p-6 rounded-2xl mb-6 shadow-lg">
          <TokenBalance account={account} />
        </div>

        <div className="bg-slate-800 p-6 rounded-2xl shadow-lg">
          <SendToken />
        </div>

      </div>
    </div>
  );
}