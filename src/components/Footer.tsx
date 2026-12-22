import { FiArrowUp, FiMapPin } from "react-icons/fi";
import { siteInfo } from "../data";

export default function Footer() {
  return (
    <footer className="site-footer">
      <span>© {new Date().getFullYear()} {siteInfo.fullName}</span>
      <span><FiMapPin /> {siteInfo.location}</span>
      <a href="#top">Voltar ao topo <FiArrowUp /></a>
    </footer>
  );
}
