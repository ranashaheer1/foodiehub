import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import FloatingProfile from "../components/FloatingProfile/FloatingProfile";

function MainLayout({ children }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
      <FloatingProfile />
    </>
  );
}

export default MainLayout;