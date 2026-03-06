import { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";

export default function WomanCard({ woman }) {
  const { lang } = useContext(LanguageContext);

  return (
    <div className="card">
      <img src={woman.img} />
      <h3>{woman.name}</h3>
      <p className="country">{woman.country}</p>
      <p>{woman.desc[lang]}</p>
    </div>
  );
}