function DataAnalysis() {
  // サンプルデータ
  const sampleData = [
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

  return (
    <div style={{ padding: "24px" }}>
      <h1>Data Analysis</h1>

      <p>サンプルデータ：勉強時間とテスト点数</p>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>名前</th>
            <th>勉強時間（時間）</th>
            <th>テスト点数</th>
          </tr>
        </thead>

        <tbody>
          {sampleData.map((item) => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.studyTime}</td>
              <td>{item.score}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DataAnalysis;
