import Header from "./components/Header";
import Footer from "./components/Footer";
import SearchWeather from "./SearchWeather.jsx";
import Forecast from "./Forecast.jsx";
import "./styles.css";

function App() {
  return (
    <div className="App">
      <h1>Weather App</h1>
      
      <Header />

      <SearchWeather />

      <Forecast />

      <Footer />
      
    </div>

  );
}

export default App;