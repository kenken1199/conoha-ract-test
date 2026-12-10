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

// APIの接続先
const API_BASE =
  window.location.hostname === "192.168.11.6" || window.location.hostname === "localhost"
    ? "http://192.168.11.6:8000"
    : "http://100.95.113.25:8000";

function Temperature() {

  // 集計期間
  const [period, setPeriod] = useState("day");

  // APIから取得したデータ
  const [dashboard, setDashboard] = useState(null);

  // エラー表示
  const [error, setError] = useState("");

  // APIからデータを取得
  useEffect(() => {

    const fetchDashboard = async () => {
      try {
        const response = await fetch(
          `${API_BASE}/dashboard?period=${period}`
        );

        if (!response.ok) {
          throw new Error("データ取得エラー");
        }

        const data = await response.json();

        if (data.error) {
          throw new Error(data.error);
        }

        setDashboard(data);
        setError("");

      } catch (err) {
        setError(
          "温度データを取得できません。APIを確認してください。"
        );
      }
    };

    fetchDashboard();

    // 5秒ごとに更新
    const timer = setInterval(fetchDashboard, 5000);

    return () => clearInterval(timer);

  }, [period]);

  // 温度表示
  const formatTemperature = (value) => {
    return value !== null && value !== undefined
      ? `${value.toFixed(2)} ℃`
      : "-- ℃";
  };

  // グラフデータ
  const chartData = {
    labels: dashboard?.chart.map(
      (item) => item.label
    ) || [],

    datasets: [
      {
        label: "平均温度",
        data: dashboard?.chart.map(
          (item) => item.avg_temperature
        ) || [],
        borderColor: "rgb(59, 130, 246)",
        backgroundColor: "rgba(59, 130, 246, 0.2)",
        tension: 0.3,
      },
      {
        label: "最高温度",
        data: dashboard?.chart.map(
          (item) => item.max_temperature
        ) || [],
        borderColor: "rgb(239, 68, 68)",
        tension: 0.3,
      },
      {
        label: "最低温度",
        data: dashboard?.chart.map(
          (item) => item.min_temperature
        ) || [],
        borderColor: "rgb(34, 197, 94)",
        tension: 0.3,
      },
    ],
  };

  // グラフの設定
  const chartOptions = {
    responsive: true,

    maintainAspectRatio: false,

    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: "温度推移",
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

  // 画面表示
  return (
    <div style={{
      padding: "24px",
      maxWidth: "1200px",
      margin: "0 auto",
    }}>

      <h1>Temperature Monitor</h1>

      {error && (
        <p style={{ color: "red" }}>{error}</p>
      )}

      {/* 温度カード */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
        gap: "16px",
        marginBottom: "24px",
      }}>

        <TemperatureCard
          title="現在温度"
          value={formatTemperature(
            dashboard?.current_temperature
          )}
          color="#3b82f6"
        />

        <TemperatureCard
          title="最高温度"
          value={formatTemperature(
            dashboard?.max_temperature
          )}
          color="#ef4444"
        />

        <TemperatureCard
          title="最低温度"
          value={formatTemperature(
            dashboard?.min_temperature
          )}
          color="#22c55e"
        />

        <TemperatureCard
          title="平均温度"
          value={formatTemperature(
            dashboard?.avg_temperature
          )}
          color="#8b5cf6"
        />

      </div>

      {/* 期間切り替え */}
      <h2>温度推移</h2>

      <div style={{
        display: "flex",
        gap: "8px",
        marginBottom: "20px",
        flexWrap: "wrap",
      }}>

        {[
          { label: "日", value: "day" },
          { label: "週", value: "week" },
          { label: "月", value: "month" },
          { label: "年", value: "year" },
        ].map((item) => (

          <button
            key={item.value}
            onClick={() => setPeriod(item.value)}
            style={{
              padding: "10px 24px",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              backgroundColor:
                period === item.value
                  ? "#3b82f6"
                  : "#e5e7eb",
              color:
                period === item.value
                  ? "white"
                  : "#333",
            }}
          >
            {item.label}
          </button>

        ))}

      </div>

      {/* グラフ */}
      <div style={{
        height: "350px",
        width: "100%",
      }}>

        <Line
          data={chartData}
          options={chartOptions}
        />

      </div>

    </div>
  );
}

// 温度カードの部品
function TemperatureCard({ title, value, color }) {

  return (
    <div style={{
      padding: "20px",
      borderRadius: "12px",
      backgroundColor: "#f3f4f6",
      borderLeft: `5px solid ${color}`,
    }}>

      <p style={{
        margin: "0 0 12px",
        color: "#666",
      }}>
        {title}
      </p>

      <h2 style={{
        margin: 0,
        fontSize: "28px",
        color: color,
      }}>
        {value}
      </h2>

    </div>
  );
}

export default Temperature;
