import { Header } from "@components/structure/Header";
import { Main } from "@components/structure/Main";
import { Footer } from "@components/structure/Footer";
import { useGsapReveal } from "@hooks/useGsapReveal";

function App() {
  const scope = useGsapReveal();
  return (
    <div ref={scope}>
      <div className="opening-light" aria-hidden="true" />
      <Header />
      <Main />
      <Footer />
    </div>
  );
}

export default App;
