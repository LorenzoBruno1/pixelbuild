import Link from "next/link";
import { Archivo, Bricolage_Grotesque, Saira } from "next/font/google";
import "./maquette.css";

// One display face per mock-up, so each direction has its own voice.
const bricolage = Bricolage_Grotesque({ variable: "--font-mq-a", subsets: ["latin"] });
const saira = Saira({ variable: "--font-mq-b", subsets: ["latin"], axes: ["wdth"] });
const archivo = Archivo({ variable: "--font-mq-c", subsets: ["latin"], axes: ["wdth"] });

export const metadata = { title: "Maquettes de la page d'accueil", robots: { index: false } };

/** Home page mock-ups: three directions to compare, on the site's real data. Not linked from the site. */
export default function MaquetteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${bricolage.variable} ${saira.variable} ${archivo.variable}`}>
      {children}
      <nav className="mq-switch" aria-label="Maquettes">
        <span>Maquette</span>
        <Link href="/maquette/a">A · Comptoir</Link>
        <Link href="/maquette/b">B · Draft</Link>
        <Link href="/maquette/c">C · Méta</Link>
        <Link href="/">Site actuel</Link>
      </nav>
    </div>
  );
}
