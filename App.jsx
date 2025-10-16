import React, { useState, useEffect } from "react";

export default function StudentInfo() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <style>
        {`
        .card {
          display: flex;
          gap: 15px;
          padding: 15px;
          border: 1px solid #ccc;
          border-radius: 10px;
          max-width: 500px;
          margin: 20px auto;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }
        .vertical {
          flex-direction: column;
          align-items: flex-start;
        }
        .horizontal {
          flex-direction: row;
          justify-content: space-between;
        }
      `}
      </style>

      <div className={`card ${isMobile ? "vertical" : "horizontal"}`}>
        <div>
          <h2>Vasavi Vennela</h2>
          <p>B.Tech - CSE</p>
        </div>
        <div>
          <p>Email: vasavi@example.com</p>
          <p>Roll No: 22CS001</p>
        </div>
      </div>
    </>
  );
}
