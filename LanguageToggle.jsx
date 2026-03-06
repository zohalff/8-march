import { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";

export default function LanguageToggle() {
  const { lang, toggleLang } = useContext(LanguageContext);
  return (
    <button className="lang-btn" onClick={toggleLang}>
      {lang === "en" ? "FA" : "EN"}
    </button>
  );
}