import { Link } from "react-router-dom";
import i18n from "i18next";
import { useTranslation } from "react-i18next";

export default function Navbar() {
  const { t } = useTranslation();

  const changeLang = (lang) => {
    i18n.changeLanguage(lang);
    localStorage.setItem("lang", lang);
  };

  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-black text-white">
      <Link to="/" className="text-gold text-xl tracking-widest">
        TORQE
      </Link>

      <div className="flex items-center gap-6">
        <Link to="/" className="hover:text-gold">
          {t("nav.home")}
        </Link>
        <Link to="/enquiry" className="hover:text-gold">
          {t("nav.enquiry")}
        </Link>

        <select
          onChange={(e) => changeLang(e.target.value)}
          defaultValue={i18n.language}
          className="bg-black border border-gold text-gold px-2 py-1"
        >
          <option value="en">English</option>
          <option value="hi">Hindi</option>
          <option value="ta">Tamil</option>
          <option value="te">Telugu</option>
          <option value="ml">Malayalam</option>
          <option value="kn">Kannada</option>
          <option value="mr">Marathi</option>
          <option value="gu">Gujarati</option>
          <option value="bn">Bengali</option>
          <option value="pa">Punjabi</option>
          <option value="ur">Urdu</option>
          <option value="de">German</option>
          <option value="fr">French</option>
          <option value="es">Spanish</option>
          <option value="it">Italian</option>
          <option value="ar">Arabic</option>
        </select>
      </div>
    </nav>
  );
}
