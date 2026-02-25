import {
  LineChart,
  Line,
  XAxis,
  YAxis,
} from "recharts";

const data = [
  { name: "Mon", value: 20 },
  { name: "Tue", value: 35 },
  { name: "Wed", value: 15 },
];

export default function ChartWidget() {
  return (
    <LineChart width={250} height={150} data={data}>
      <XAxis dataKey="name" />
      <YAxis />
      <Line dataKey="value" />
    </LineChart>
  );
}