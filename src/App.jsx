import PriceChart from "./components/PriceChart";

import {
  Wallet,
  Send,
  LayoutDashboard,
} from "lucide-react";

export default function App() {
  return (
    <div className="flex min-h-screen bg-slate-950 text-white">

      {/* SIDEBAR */}
      <div className="w-64 bg-slate-900 p-6">

        <h1 className="text-3xl font-bold mb-10">
          UYA.io
        </h1>

        <div className="space-y-6">

          <div className="flex items-center gap-3 cursor-pointer">
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </div>

          <div className="flex items-center gap-3 cursor-pointer">
            <Wallet size={20} />
            <span>Wallet</span>
          </div>

          <div className="flex items-center gap-3 cursor-pointer">
            <Send size={20} />
            <span>Transfer</span>
          </div>

        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 p-8">

        {/* TOP */}
        <div className="flex justify-between items-center mb-8">

          <h2 className="text-4xl font-bold">
            UYA Dashboard
          </h2>

          <button className="bg-blue-600 px-5 py-2 rounded-xl">
            Connect Wallet
          </button>
        </div>

        {/* CARDS */}
        <div className="grid grid-cols-3 gap-6">

          <div className="bg-slate-900 p-6 rounded-2xl">
            <h3 className="text-xl mb-4">
              Total Balance
            </h3>

            <p className="text-3xl font-bold">
              10,000 UYA
            </p>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl">
            <h3 className="text-xl mb-4">
              Wallet Address
            </h3>

            <p className="text-sm">
              0xf39Fd6e51...
            </p>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl">
            <h3 className="text-xl mb-4">
              Network
            </h3>

            <p className="text-2xl font-bold">
              Hardhat Local
            </p>
          </div>

        </div>

        {/* SEND TOKEN */}
        <div className="bg-slate-900 p-6 rounded-2xl mt-8">

          <h2 className="text-2xl mb-6">
            Send UYA
          </h2>

          <div className="space-y-4">

            <input
              className="w-full p-3 rounded-xl bg-slate-800"
              placeholder="Wallet Address"
            />

            <input
              className="w-full p-3 rounded-xl bg-slate-800"
              placeholder="Amount"
            />

            <button className="bg-green-600 px-6 py-3 rounded-xl">
              Send Token
            </button>

          </div>
        </div>

      </div>
    </div>
  );
}