import { useEffect, useState } from "react";

export default function Celebration() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    setTimeout(() => setShow(false), 3500);
  }, []);

  if (!show) return null;

  return (
    <div className="celebration">
      <h1>🎉 Happy Women's Day 🎉</h1>
      <p>March 8</p>
    </div>
  );
}