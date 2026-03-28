import { useEffect, useState } from "react";
import "./App.css";
import io from "socket.io-client";

import DashboardTable from "./components/DashboardTable";
import Input from "./components/Input";
function App() {
  const [name, setName] = useState("");
  const [score, setScore] = useState(0);
  const [result, setResult] = useState([]);

  const socket = io("localhost:3000");

  useEffect(() => {
    const connectSocket = () => {
      socket.on("playerScores", (playerScores) => {
        setResult(playerScores);
      });
    };
    connectSocket();

    return () => {
      socket.off("playerScores");
    };
  }, []);

  const handleNameChange = (e) => {
    const val = e.target.value;
    setName(val);
  };

  const handleScoreChange = (e) => {
    const val = e.target.value;
    setScore(val);
  };

  const handleSubmit = () => {
    const newObj = { name, score, id: crypto.randomUUID() };
    socket.emit("score", newObj);
    setName("");
    setScore(0);
  };

  const handleRemove = (id) => {
    const elemIndex = result.findIndex((res) => res.id === id);

    socket.emit("remove", elemIndex);
  };

  const handleUpdate = (id, data) => {
    socket.emit("update", id, data);
  };

  return (
    <>
      <Input
        name={name}
        score={score}
        handleNameChange={handleNameChange}
        handleScoreChange={handleScoreChange}
        handleSubmit={handleSubmit}
      />
      <DashboardTable
        result={result}
        handleRemove={handleRemove}
        handleUpdate={handleUpdate}
      />
    </>
  );
}

export default App;
