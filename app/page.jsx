import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Novelties from "@/components/Novelties";
import ArabicTrio, { LinkBand } from "@/components/ArabicTrio";
import StatementBand from "@/components/StatementBand";
import NewCollection from "@/components/NewCollection";
import TechnicalShowcase from "@/components/TechnicalShowcase";
import Accessories from "@/components/Accessories";
import FeaturedInstagram from "@/components/FeaturedInstagram";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar overlay active="HOME" />
      <Hero />
      <Novelties />
      <LinkBand />
      <ArabicTrio />
      <StatementBand rule>
        A Statement of Brilliance.
        <br />
        The Diamond Collection by NMJ
        <br />
        Where Elegance Meets Precision.
      </StatementBand>
      <NewCollection />
      <StatementBand center>
        In the world of NMJ, beauty lives in the details, refined watches, signature fragrances,
        and bold accessories made to last
      </StatementBand>
      <TechnicalShowcase />
      <StatementBand center>
        More than an accessory — every NMJ piece is a detail of distinction, crafted to complete
        your story
      </StatementBand>
      <Accessories />
      <FeaturedInstagram />
      <Footer />
    </main>
  );
}
