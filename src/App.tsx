import OceanGuardFooter from "./components/common/OceanGuardFooter";
import OceanInitiatives from "./pages/conservation/OceanInitiatives";
import TakeAction from "./pages/conservation/TakeAction";
import ResearchCentre from "./pages/research/ResearchCentre";
import OceanThreats from "./pages/explorer/OceanThreats";
import MarineProtection from "./pages/conservation/MarineProtection";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/common/Navbar";
import Home from "./pages/Home";
import MarineLife from "./pages/explorer/MarineLife";

import ConservationHub from "./pages/conservation/ConservationHub";
import CommunityReports from "./pages/conservation/CommunityReports";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/explore/marine-life"
          element={<MarineLife />}
        />

        <Route
          path="/conservation"
          element={<ConservationHub />}
        />

        <Route
          path="/conservation/community-reports"
          element={<CommunityReports />}
        />
      <Route path="/conservation/marine-protection" element={<MarineProtection />} />
      <Route path="/explore/threats" element={<OceanThreats />} />
      <Route path="/research" element={<ResearchCentre />} />
      <Route path="/conservation/take-action" element={<TakeAction />} />
      <Route path="/conservation/ocean-initiatives" element={<OceanInitiatives />} />
      </Routes>
      <OceanGuardFooter />
    </BrowserRouter>
  );
}

export default App;






