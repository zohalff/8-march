import { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";

export default function Home() {
  const { lang } = useContext(LanguageContext);

  return (
    <div className="home">
      <h1>{lang === "en" ? "International Women's Day" : "روز جهانی زن"}</h1>
      <p>{lang === "en" ? "Celebrating powerful women around the world" : "تجلیل از زنان قدرتمند در سراسر جهان"}</p>
      <div className="saturn">
        Inspired by the future brand <b>SATURN</b> 🪐
      </div>
    </div>
  );
}