import Footer from "@/components/layout/footer";
import MobileNavFooter from "@/components/layout/mobile-nav-footer";
import Navbar from "@/components/layout/navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="h-screen"></main>
      <Footer />
      <MobileNavFooter />
    </>
  );
}
