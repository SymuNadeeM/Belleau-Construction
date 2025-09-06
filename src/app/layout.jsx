import FooterSection from "@/components/layouts/footer";
import Navbar from "@/components/layouts/navbar";
import ParlonsNous from "@/components/shared/parlons-nous";
import "../styles/globals.css";

export const metadata = {
  title: "Constructions Christian Belleau",
  description: "Toujours au coeur de vos projets",
  locale: "fr_ca",
  type: "website",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header>
          <Navbar />
        </header>
        <main>{children}</main>
        <footer>
          <ParlonsNous />
          <FooterSection />
        </footer>
      </body>
    </html>
  );
}
