import { Routes, Route } from "react-router";
import Home from "./pages/Home";
import Counter from "./pages/Counter";
import Todo from "./pages/Todo";
import Temperature from "./pages/Temperature";
import Weather from "./pages/Weather";
import DataAnalysis from "./pages/DataAnalysis";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/counter" element={<Counter />} />

      <Route path="/todo" element={<Todo />} />

      <Route path="/weather" element={<Weather />} />

      <Route path="/chart" element={<Temperature />} />

      <Route path="/data" element={<DataAnalysis />} />

      <Route path="/test" element={<h1>Test</h1>} />

      <Route path="*" element={<h1>404 Not Found</h1>} />
    </Routes>
  );
}

export default App;
