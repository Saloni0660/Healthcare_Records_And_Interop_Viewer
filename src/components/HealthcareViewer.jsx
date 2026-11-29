// Owner: Sachin - main layout + view routing
import { useApp } from "../context/AppContext.jsx";
import Navbar from "./Navbar.jsx";
import Sidebar from "./Sidebar.jsx";
import Dashboard from "./Dashboard.jsx";
import Timeline from "./Timeline.jsx";
import LabChart from "./LabChart.jsx";
import Summary from "./Summary.jsx";
import InteroperabilityViewer from "./InteroperabilityViewer.jsx";

const VIEWS = {
  dashboard: Dashboard,
  timeline: Timeline,
  labs: LabChart,
  summary: Summary,
  interop: InteroperabilityViewer,
};

export default function HealthcareViewer() {
  const { view } = useApp();
  const View = VIEWS[view] || Dashboard;
  return (
    <div className="shell">
      <Navbar />
      <Sidebar />
      <main className="content">
        <View />
      </main>
    </div>
  );
}
