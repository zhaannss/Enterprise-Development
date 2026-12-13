import Header from "./Header";
import Footer from "./Footer";

export default function Layout({ children, authOnly = false, noFooter = false }) {
  return <div className="app-shell"><Header authOnly={authOnly} /><main>{children}</main>{!noFooter && <Footer />}</div>;
}
