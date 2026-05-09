"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("[localhost](http://localhost:3001)")
      .then((res) => res.text())
      .then((data) => setMessage(data))
      .catch(() => setMessage("Backend not reachable"));
  }, []);

  return (
    <main style={{ textAlign: "center", marginTop: "3rem" }}>
      <h1>Tourism Platform</h1>
      <p>{message}</p>
    </main>
  );
}




