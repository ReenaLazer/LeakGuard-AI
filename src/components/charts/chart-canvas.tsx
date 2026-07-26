import {
  Chart as ChartJS,
  ArcElement,
  BarElement,
  CategoryScale,
  Filler,
  Legend,
  LineElement,
  LinearScale,
  PointElement,
  Tooltip,
  type ChartData,
  type ChartOptions,
} from "chart.js";
import { Bar, Doughnut, Line } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  BarElement,
  CategoryScale,
  Filler,
  Legend,
  LineElement,
  LinearScale,
  PointElement,
  Tooltip,
);

export type ChartKind = "line" | "doughnut" | "bar";

export interface ChartCanvasProps {
  kind: ChartKind;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: ChartData<any>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  options?: ChartOptions<any>;
}

export default function ChartCanvas({ kind, data, options }: ChartCanvasProps) {
  if (kind === "doughnut") return <Doughnut data={data} options={options} />;
  if (kind === "bar") return <Bar data={data} options={options} />;
  return <Line data={data} options={options} />;
}