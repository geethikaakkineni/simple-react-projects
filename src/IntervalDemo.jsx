import { useState, useEffect } from "react";

function IntervalDemo() {
  //Clock
  const [time, setTime] = useState(new Date());

  //Polling data
  const [data, setData] = useState(null);

  //Animation
  const [position, setPosition] = useState(0);

  // Clock interval 
  useEffect(() => {
    const clockId = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(clockId);
  }, []);

  // Polling interval
  useEffect(() => {
    const pollId = setInterval(() => {
      // Fake fetch
      setData(`Data fetched at ${new Date().toLocaleTimeString()}`);
    }, 5000);
    return () => clearInterval(pollId);
  }, []);

  // Animation interval
  useEffect(() => {
    const animId = setInterval(() => {
      setPosition((pos) => (pos >= 300 ? 0 : pos + 5));
    }, 50);
    return () => clearInterval(animId);
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "monospace" }}>
      <h2>Clock: {time.toLocaleTimeString()}</h2>
      <h3>{data}</h3>
      <div
        style={{
          position: "relative",
          width: "320px",
          height: "50px",
          border: "1px solid black",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: `${position}px`,
            top: 0,
            width: "50px",
            height: "50px",
            backgroundColor: "limegreen",
          }}
        ></div>
      </div>
    </div>
  );
}

export default IntervalDemo;
