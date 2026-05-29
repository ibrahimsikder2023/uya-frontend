import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { day: "Mon", price: 1 },
  { day: "Tue", price: 2 },
  { day: "Wed", price: 1.5 },
  { day: "Thu", price: 3 },
  { day: "Fri", price: 2.5 },
  { day: "Sat", price: 4 },
  { day: "Sun", price: 5 },
];

export default function PriceChart() {
  return (
    <div className="bg-slate-900 p-6 rounded-2xl mt-8">

      <h2 className="text-2xl mb-6">
        UYA Price Chart
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          
          <XAxis dataKey="day" />
          
          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="price"
            stroke="#3b82f6"
            strokeWidth={3}
          />

        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}