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
import { Homepage } from "./pages/homepage";
import { Projects } from "./pages/projects";
import { About } from "./pages/about";
import { VideoPlayer } from "./pages/videoplayer";
import { Warner } from "./pages/warner";
import { Buildbook } from "./pages/buildbook";
import { CloudEstate } from "./pages/cloudestate";
import { TheMuseJDP } from "./pages/themuse-JDP";
import { TheMuseMaya } from "./pages/themuse-Maya";
import { TheMuseSearch } from "./pages/themuse-search";
import { TheMuseRebrand } from "./pages/themuse-rebrand";
import { Sandbox } from "./pages/sandbox";
import { ExploreWork } from "./pages/explore-work";
import { Explore2 } from "./pages/explore2";
import { ArchiveProjects } from "./pages/archive-projects";
import { AllProjects } from "./pages/all-projects";
import { DesignSystem } from "./pages/design-system";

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
        <Route path="/" element={<Homepage />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/archive" element={<ArchiveProjects />} />
        <Route path="/about" element={<About />} />
        <Route path="/videoplayer" element={<VideoPlayer />} />
        <Route path="/warner" element={<Warner />} />
        <Route path="/buildbook" element={<Buildbook />} />
        <Route path="/cloudestate" element={<CloudEstate />} />
        <Route path="/themuse-JDP" element={<TheMuseJDP />} />
        <Route path="/themuse-Maya" element={<TheMuseMaya />} />
        <Route path="/themuse-search" element={<TheMuseSearch />} />
        <Route path="/themuse-rebrand" element={<TheMuseRebrand />} />
        <Route path="/sandbox" element={<Sandbox />} />
        <Route path="/explore/work" element={<ExploreWork />} />
        <Route path="/explore1" element={<ExploreWork />} />
        <Route path="/explore2" element={<Explore2 />} />
        <Route path="/all-projects" element={<AllProjects />} />
        <Route path="/design-system" element={<DesignSystem />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Footer />
      {import.meta.env.DEV && <Agentation />}
    </div>
  );
}

export default App;
