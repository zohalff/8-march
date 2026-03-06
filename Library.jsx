import { women } from "../data/women";
import WomanCard from "../components/WomanCard";

export default function Library() {
  return (
    <div className="library">
      <h1>Strong Women</h1>
      <div className="grid">
        {women.map((w, i) => (
          <WomanCard key={i} woman={w} />
        ))}
      </div>
    </div>
  );
}