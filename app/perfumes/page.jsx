import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Plp from "@/components/Plp";
import { perfumes } from "@/lib/data";

export const metadata = { title: "Perfumes — NMJ" };

export default function PerfumesPage() {
  return (
    <main>
      <Navbar active="PERFUME" />
      <Plp title="Perfumes" count={6} priceMin={180} priceMax={520} step={10} items={perfumes} kind="perfume" />
      <Footer />
    </main>
  );
}
