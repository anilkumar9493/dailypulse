import {
  Bookmark,
  Coins,
  Cpu,
  Film,
  Globe,
  Home,
  Landmark,
  Newspaper,
} from "lucide-react";

const ICON_MAP = {
  home: Home,
  movies: Film,
  india: Globe,
  politics: Landmark,
  tech: Cpu,
  "gold-silver": Coins,
  saved: Bookmark,
};

export function CategoryIcon({ name, className = "h-4 w-4" }) {
  const key = String(name || "").replace("/", "").toLowerCase() || "home";
  const Icon = ICON_MAP[key] || Newspaper;
  return <Icon className={className} />;
}
