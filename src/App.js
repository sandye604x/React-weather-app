import Header from "./components/Header";
import Footer from "./components/Footer";
import SearchWeather from "./SearchWeather";
import Forecast from "./Forecast";
import "./styles.css";

export default function App() {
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
