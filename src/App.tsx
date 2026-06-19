import { useState } from "react";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
  useLocation,
} from "react-router-dom";
import { Agentation } from "agentation";

import { ScrollToTop } from "./components/scrolltotop";
import { GoogleAnalytics } from "./components/GoogleAnalytics"; // Add this import

// Component Imports
import { Nav } from "./components/nav";
import { Footer } from "./components/footer";
import { MenuModal } from "./components/menu-modal";

// Page Components
import { Explore2 } from "./pages/explore2";

function App() {
  return (
    <Router>
      <ScrollToTop />
      <AppContent />
    </Router>
  );
}

function AppContent() {
  const location = useLocation();
  const [isMenuModalOpen, setIsMenuModalOpen] = useState(false);

  const toggleMenuModal = () => setIsMenuModalOpen(!isMenuModalOpen);
  const closeMenuModal = () => setIsMenuModalOpen(false);

  // Add your Google Analytics tracking ID here
  const GA_TRACKING_ID = "G-M725NZBLQD"; // Replace with your actual tracking ID

  // list all the routes that should trigger dark mode
  const darkRoutes = [
    "/videoplayer",
    "/warner",
    "/cloudestate",
    "/buildbook",
    "/themuse-JDP",
    "/themuse-Maya",
    "/themuse-search",
    "/themuse-rebrand",
  ];
  const isDarkMode = darkRoutes.includes(location.pathname);
  const hideNav = location.pathname === "/design-system";

  return (
    <div className={`${isDarkMode ? "dark" : ""} bg-brand-greys-0`}>
      <GoogleAnalytics trackingId={GA_TRACKING_ID} />
      {!hideNav && <Nav onBurgerMenuClick={toggleMenuModal} />}
      {isMenuModalOpen && <MenuModal onClose={closeMenuModal} />}

      <Routes>
        <Route path="/" element={<Explore2 />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Footer />
      {import.meta.env.DEV && <Agentation />}
    </div>
  );
}

export default App;
