import Header from "./components/Header";
import Footer from "./components/Footer";
import SearchWeather from "./SearchWeather.jsx";
import Forecast from "./Forecast.jsx";
import "./styles.css";

function App() {
  return (
    <div className="App">
      <div className = "container">
        <div className = "weather_container">
      
      <Header />

      <SearchWeather />

      <Forecast />
      </div>
    </div>
      <Footer />
      
  </div>

  );
}

export default App;