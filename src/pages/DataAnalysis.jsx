import { useState, useEffect } from "react";
import { Bar, Scatter } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  PointElement,
  LineElement,
  LineController,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  PointElement,
  LineElement,
  LineController,
);

function DataAnalysis() {
  // サンプルデータ
  const [sampleData, setSampleData] = useState(() => {
    const savedData = localStorage.getItem("analysisData");

    if (savedData !== null) {
      try {
        const parsedData = JSON.parse(savedData);

        if (Array.isArray(parsedData)) {
          return parsedData;
        }
      } catch (error) {
        console.error("保存データの読み込みに失敗しました", error);
      }
    }

    return [
      { id: 1, name: "Aさん", studyTime: 1, score: 52 },
      { id: 2, name: "Bさん", studyTime: 2, score: 65 },
      { id: 3, name: "Cさん", studyTime: 3, score: 70 },
      { id: 4, name: "Dさん", studyTime: 2, score: 68 },
      { id: 5, name: "Eさん", studyTime: 4, score: 80 },
      { id: 6, name: "Fさん", studyTime: 5, score: 85 },
      { id: 7, name: "Gさん", studyTime: 3, score: 75 },
      { id: 8, name: "Hさん", studyTime: 6, score: 95 },
      { id: 9, name: "Iさん", studyTime: 4, score: 82 },
      { id: 10, name: "Jさん", studyTime: 2, score: 72 },
    ];
  });

  // その他の状態管理
  const [studyHours, setStudyHours] = useState(1);
  const [newName, setNewName] = useState("");
  const [newStudyTime, setNewStudyTime] = useState("");
  const [newScore, setNewScore] = useState("");

  // データが変更されたら自動保存
  useEffect(() => {
    localStorage.setItem("analysisData", JSON.stringify(sampleData));
  }, [sampleData]);

  // データ追加
  const addData = () => {
    if (newName.trim() === "" || newStudyTime === "" || newScore === "") {
      alert("すべての項目を入力してください");
      return;
    }

    const newData = {
      id: Date.now(),
      name: newName,
      studyTime: Number(newStudyTime),
      score: Number(newScore),
    };

    setSampleData((prevData) => [...prevData, newData]);

    setNewName("");
    setNewStudyTime("");
    setNewScore("");
  };

  // テスト点数だけを取り出す
  const scores = sampleData.map((item) => item.score);

  // 平均値
  const average =
    scores.length > 0
      ? scores.reduce((sum, score) => sum + score, 0) / scores.length
      : 0;

  // 小さい順に並べる
  const sortedScores = [...scores].sort((a, b) => a - b);

  // 中央値
  const middle = Math.floor(sortedScores.length / 2);

  const median =
    sortedScores.length === 0
      ? 0
      : sortedScores.length % 2 === 0
        ? (sortedScores[middle - 1] + sortedScores[middle]) / 2
        : sortedScores[middle];

  // 最大値・最小値
  const max = scores.length > 0 ? Math.max(...scores) : 0;
  const min = scores.length > 0 ? Math.min(...scores) : 0;

  // 分散
  const variance =
    scores.length > 0
      ? scores.reduce((sum, score) => {
          return sum + Math.pow(score - average, 2);
        }, 0) / scores.length
      : 0;

  // 標準偏差
  const standardDeviation = Math.sqrt(variance);

  // 点数を10点刻みで分類する
  const histogram = [
    { range: "50〜59", count: 0 },
    { range: "60〜69", count: 0 },
    { range: "70〜79", count: 0 },
    { range: "80〜89", count: 0 },
    { range: "90〜99", count: 0 },
  ];

  scores.forEach((score) => {
    const index = Math.floor(score / 10) - 5;

    if (index >= 0 && index < histogram.length) {
      histogram[index].count++;
    }
  });

  const histogramData = {
    labels: histogram.map((item) => item.range),
    datasets: [
      {
        label: "人数",
        data: histogram.map((item) => item.count),
        backgroundColor: "rgba(54, 162, 235, 0.6)",
      },
    ],
  };

  // 勉強時間の平均
  const averageStudyTime =
    sampleData.length > 0
      ? sampleData.reduce((sum, item) => sum + item.studyTime, 0) /
        sampleData.length
      : 0;

  // 共分散
  const covariance =
    sampleData.length > 0
      ? sampleData.reduce((sum, item) => {
          return (
            sum + (item.studyTime - averageStudyTime) * (item.score - average)
          );
        }, 0) / sampleData.length
      : 0;

  // 勉強時間の分散
  const studyVariance =
    sampleData.length > 0
      ? sampleData.reduce((sum, item) => {
          return sum + Math.pow(item.studyTime - averageStudyTime, 2);
        }, 0) / sampleData.length
      : 0;

  // 勉強時間の標準偏差
  const studyStandardDeviation = Math.sqrt(studyVariance);

  // 相関係数
  const correlation =
    studyStandardDeviation === 0 || standardDeviation === 0
      ? 0
      : covariance / (studyStandardDeviation * standardDeviation);

  // 回帰直線の傾き
  const slope = studyVariance === 0 ? 0 : covariance / studyVariance;

  // 回帰直線の切片
  const intercept = average - slope * averageStudyTime;

  // 予測点数
  const predictedScore = slope * studyHours + intercept;

  // 散布図データ
  const scatterData = {
    datasets: [
      {
        label: "実際のデータ",
        data: sampleData.map((item) => ({
          x: item.studyTime,
          y: item.score,
        })),
        backgroundColor: "rgba(255, 99, 132, 0.8)",
        pointRadius: 6,
      },
      {
        label: "予測結果",
        data: [
          {
            x: studyHours,
            y: predictedScore,
          },
        ],
        backgroundColor: "green",
        pointRadius: 8,
      },
      {
        label: "回帰直線",
        data: [
          {
            x: 0,
            y: intercept,
          },
          {
            x: 7,
            y: slope * 7 + intercept,
          },
        ],
        type: "line",
        borderColor: "blue",
        borderWidth: 2,
        pointRadius: 0,
        fill: false,
      },
    ],
  };

  return (
    <div style={{ padding: "24px" }}>
      <h1>Data Analysis</h1>

      <h2>データを追加</h2>

      <div>
        <input
          type="text"
          placeholder="名前"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
        />

        <input
          type="number"
          placeholder="勉強時間"
          value={newStudyTime}
          onChange={(e) => setNewStudyTime(e.target.value)}
        />

        <input
          type="number"
          placeholder="テスト点数"
          value={newScore}
          onChange={(e) => setNewScore(e.target.value)}
        />

        <button onClick={addData}>データを追加</button>
      </div>

      <p>サンプルデータ：勉強時間とテスト点数</p>
      <p>登録人数：{sampleData.length}人</p>

      <h2>基本統計量</h2>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        <div>
          <h3>平均値</h3>
          <p>{average.toFixed(1)} 点</p>
        </div>

        <div>
          <h3>中央値</h3>
          <p>{median} 点</p>
        </div>

        <div>
          <h3>最大値</h3>
          <p>{max} 点</p>
        </div>

        <div>
          <h3>最小値</h3>
          <p>{min} 点</p>
        </div>
      </div>

      <h2>データのばらつき</h2>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        <div>
          <h3>分散</h3>
          <p>{variance.toFixed(2)}</p>
        </div>

        <div>
          <h3>標準偏差</h3>
          <p>{standardDeviation.toFixed(2)} 点</p>
        </div>
      </div>

      <h2>テスト点数の分布（ヒストグラム）</h2>

      <div style={{ maxWidth: "600px" }}>
        <Bar
          data={histogramData}
          options={{
            responsive: true,
            plugins: {
              legend: {
                display: false,
              },
              title: {
                display: true,
                text: "テスト点数の分布",
              },
            },
            scales: {
              y: {
                beginAtZero: true,
                ticks: {
                  stepSize: 1,
                },
                title: {
                  display: true,
                  text: "人数",
                },
              },
              x: {
                title: {
                  display: true,
                  text: "点数",
                },
              },
            },
          }}
        />
      </div>

      <h2>勉強時間とテスト点数の関係（散布図）</h2>

      <div style={{ maxWidth: "600px" }}>
        <Scatter
          data={scatterData}
          options={{
            responsive: true,
            plugins: {
              legend: {
                display: true,
              },
            },
            scales: {
              x: {
                type: "linear",
                title: {
                  display: true,
                  text: "勉強時間（時間）",
                },
              },
              y: {
                title: {
                  display: true,
                  text: "テスト点数",
                },
              },
            },
          }}
        />
      </div>

      <h3>回帰分析</h3>

      <p>
        回帰直線の式： y = {slope.toFixed(2)}x + {intercept.toFixed(2)}
      </p>

      <h3>点数を予測する</h3>

      <label>
        勉強時間（時間）：
        <input
          type="number"
          min="0"
          max="10"
          step="0.5"
          value={studyHours}
          onChange={(e) => setStudyHours(Number(e.target.value))}
        />
      </label>

      <p>
        予測点数：
        <strong>{predictedScore.toFixed(1)}点</strong>
      </p>

      <p>
        {predictedScore >= 100
          ? "予測点数が100点を超えています。予測値として参考程度に見てください。"
          : predictedScore < 0
            ? "予測点数が0点未満です。予測値として参考程度に見てください。"
            : `勉強時間が${studyHours}時間の場合、予測点数は${predictedScore.toFixed(1)}点です。`}
      </p>

      <h2>相関分析</h2>

      <div>
        <h3>相関係数</h3>
        <p style={{ fontSize: "28px", fontWeight: "bold" }}>
          {correlation.toFixed(3)}
        </p>

        <p>
          {correlation >= 0.7
            ? "強い正の相関があります"
            : correlation >= 0.4
              ? "中程度の正の相関があります"
              : correlation >= 0.2
                ? "弱い正の相関があります"
                : correlation <= -0.7
                  ? "強い負の相関があります"
                  : correlation <= -0.4
                    ? "中程度の負の相関があります"
                    : correlation <= -0.2
                      ? "弱い負の相関があります"
                      : "相関はほとんどありません"}
        </p>
      </div>

      <h2>データ一覧</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>名前</th>
            <th>勉強時間（時間）</th>
            <th>テスト点数</th>
            <th>操作</th>
          </tr>
        </thead>

        <tbody>
          {sampleData.map((item) => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.studyTime}</td>
              <td>{item.score}</td>
              <td>
                <button
                  onClick={() =>
                    setSampleData((prevData) =>
                      prevData.filter((data) => data.id !== item.id),
                    )
                  }
                >
                  削除
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DataAnalysis;
