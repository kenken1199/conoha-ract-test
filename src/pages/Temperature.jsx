
import { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const API_URL =
  window.location.hostname === "192.168.11.6"
    ? "http://192.168.11.6:8000/temperatures"
    : "http://100.95.113.25:8000/temperatures";

function Temperature() {
  const [temperatures, setTemperatures] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTemperatures = async () => {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("データの取得に失敗しました");
        }

        const data = await response.json();
        setTemperatures(data);
        setError("");
      } catch (err) {
        setError("温度データを取得できません。APIの起動状態を確認してください。");
      }
    };

    fetchTemperatures();

    const timer = setInterval(fetchTemperatures, 5000);

    return () => clearInterval(timer);
  }, []);

  const chartData = {
    labels: temperatures.map((item) =>
      new Date(item.recorded_at).toLocaleTimeString()
    ),
    datasets: [
      {
        label: "温度 (℃)",
        data: temperatures.map((item) => item.temperature),
        borderColor: "rgb(59, 130, 246)",
        backgroundColor: "rgba(59, 130, 246, 0.2)",
        tension: 0.3,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: "リアルタイム温度",
      },
    },
    scales: {
      y: {
        title: {
          display: true,
          text: "温度 (℃)",
        },
      },
    },
  };

  return (
    <div style={{ padding: "24px" }}>
      <h1>温度モニター</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <p>
        現在の温度：
        {temperatures.length > 0
          ? `${temperatures[temperatures.length - 1].temperature.toFixed(2)} ℃`
          : "データ取得中..."}
      </p>

      <Line data={chartData} options={chartOptions} />
    </div>
  );
}

export default Temperature;
