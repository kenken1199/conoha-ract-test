
import { useEffect, useState } from "react";

function getWeatherText(code) {
  if (code === 0) return "快晴";
  if (code === 1) return "おおむね晴れ";
  if (code === 2) return "一部曇り";
  if (code === 3) return "曇り";
  if (code === 45 || code === 48) return "霧";
  if (code >= 51 && code <= 57) return "霧雨";
  if (code >= 61 && code <= 67) return "雨";
  if (code >= 71 && code <= 77) return "雪";
  if (code >= 80 && code <= 82) return "にわか雨";
  if (code >= 85 && code <= 86) return "にわか雪";
  if (code >= 95) return "雷雨";

  return "不明";
}

function getWeatherIcon(code) {
  if (code === 0) return "☀️";
  if (code === 1) return "🌤️";
  if (code === 2) return "⛅";
  if (code === 3) return "☁️";
  if (code === 45 || code === 48) return "🌫️";
  if (code >= 51 && code <= 57) return "🌦️";
  if (code >= 61 && code <= 67) return "🌧️";
  if (code >= 71 && code <= 77) return "❄️";
  if (code >= 80 && code <= 82) return "🌦️";
  if (code >= 85 && code <= 86) return "🌨️";
  if (code >= 95) return "⛈️";

  return "🌡️";
}

function Weather() {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const response = await fetch(
          "https://api.open-meteo.com/v1/forecast?latitude=34.768&longitude=136.130&current=temperature_2m,relative_humidity_2m,weather_code&daily=temperature_2m_max,temperature_2m_min&timezone=Asia%2FTokyo"
        );

        if (!response.ok) {
          throw new Error("天気データの取得に失敗しました");
        }

        const data = await response.json();
        setWeather({
  ...data.current,
  maxTemperature: data.daily.temperature_2m_max[0],
  minTemperature: data.daily.temperature_2m_min[0],
});
      } catch (err) {
        setError("天気データを取得できませんでした。");
      }
    };

    fetchWeather();
  }, []);

  return (
    <div style={{ padding: "24px" }}>
      <h1>伊賀市の天気</h1>

      {error && <p>{error}</p>}

      {!weather && !error && <p>読み込み中...</p>}

      {weather && (
        <div>
          <h2 style={{ fontSize: "48px" }}>{getWeatherIcon(weather.weather_code)}</h2>
          <h2>{weather.temperature_2m} ℃</h2>
          <p>湿度：{weather.relative_humidity_2m} %</p>
          <p>最高気温：{weather.maxTemperature} ℃</p>
<p>最低気温：{weather.minTemperature} ℃</p>
          <p>天気：{getWeatherText(weather.weather_code)}</p>
        </div>
      )}
    </div>
  );
}

export default Weather;
