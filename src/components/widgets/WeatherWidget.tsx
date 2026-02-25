import { useEffect, useState } from "react";

export default function WeatherWidget() {
  const [temp, setTemp] = useState("");

  useEffect(() => {
    setTimeout(() => {
      setTemp("32°C Chennai");
    }, 500);
  }, []);

  return <h3>{temp}</h3>;
}