// Owner: Sachin
import { AppProvider } from "./context/AppContext.jsx";
import HealthcareViewer from "./components/HealthcareViewer.jsx";

export default function App() {
  return (
    <AppProvider>
      <HealthcareViewer />
    </AppProvider>
  );
}
