// src/App.jsx
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Book from "./components/Book";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <Book />
      <Contact />
      <Footer />
    </main>
  );
}

export default App;