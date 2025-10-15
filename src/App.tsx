import TabNavigationLayout from "./pages/layout";
import SettingsPage from "./pages/settings";

function App() {
  return (
    <div className="w-full h-screen">
      <TabNavigationLayout>
        <SettingsPage />
      </TabNavigationLayout>
    </div>
  );
}

export default App;
