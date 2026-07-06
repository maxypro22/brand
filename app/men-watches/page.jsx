import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Plp from "@/components/Plp";
import { menWatches } from "@/lib/data";

export const metadata = { title: "Men Watches — NMJ" };

export default function MenWatchesPage() {
  return (
    <main>
      <Navbar active="WATCHES" />
      <Plp title="Men Watches" count={61} priceMin={1120} priceMax={5800} step={10} items={menWatches} kind="watch" />
      <Footer />
    </main>
  );
}
