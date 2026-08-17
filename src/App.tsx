import TopBar from "./components/TopBar";
import Hero from "./components/Hero";
import About from "./components/About";
import Stack from "./components/Stack";
import DeploymentLog from "./components/DeploymentLog";
import Incidents from "./components/Incidents";
import Education from "./components/Education";
import Connect from "./components/Connect";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <>
      <TopBar />
      <div className="wrap">
        <Hero />
        <About />
        <Stack />
        <DeploymentLog />
        <Incidents />
        <Education />
        <Connect />
      </div>
      <Footer />
    </>
  );
}

export default App;
