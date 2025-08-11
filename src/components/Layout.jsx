// components/Layout.jsx
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout({ children }) {
  return (
    <div
      className="min-h-screen bg-slate-50 text-slate-900
                    dark:bg-slate-950 dark:text-slate-100"
    >
      <Navbar />
      <div className="flex-grow">{children}</div>
      <Footer />
    </div>
  );
}
