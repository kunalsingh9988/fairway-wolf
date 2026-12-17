import Header from "../components/Header";
import Footer from "../components/Footer";

export default function ClassicLayout({ children }) {
  return (
    <div className="classic">
      <Header />
      {children}
      <Footer />
    </div>
  );
}
