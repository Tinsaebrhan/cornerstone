import Navbar from "@/components/Navbar";
import { useInteractivity } from "@/hooks/useInteractivity";
import {
  Footer,
  Hero,
  Performance,
  Verticals,
} from "./sections";

function Home() {
  useInteractivity();

  return (
    <div className="body">
      <Navbar />
      <Hero />
      <Performance />
      <Verticals />
      <Footer />
    </div>
  );
}

export default Home;
