import React, { useState, useEffect } from 'react';
import Header from './Header';
import CarCard from './CarCard';
import WelcomeSearch from './WelcomeSearch';

const cars = [
  ["Toyota Supra MK4", "Ikona tuningu i filmu Szybcy i Wściekli", "https://i.ytimg.com/vi/LVQh4IPty2g/maxresdefault.jpg"],
  ["Porsche 911 Turbo S", "Jeden z najszybszych seryjnych aut", "https://images-porsche.imgix.net/-/media/D1554F444AEF4C96A92C2E88F3F20A94_1982732C3A4D4D3AAAB76486D51AD62C_CZ26W10OX0001-911-turbo-s-side?w=2560&h=1440&q=45&crop=faces%2Centropy%2Cedges&auto=format"],
  ["Ferrari 488 GTB", "Włoski supersamochód z V8", "https://upload.wikimedia.org/wikipedia/commons/7/7c/2018_Ferrari_488_GTB_Spider_S-A_3.9_Front.jpg"],
  ["Lamborghini Huracán", "Agresywny design i moc", "https://www.cataloge.eu/media/lamborghini/3/pl/lamborghini-huracan-2014.jpg"],
  ["BMW M3 E30", "Klasyk driftu i rajdów", "https://i.pinimg.com/736x/ef/56/2d/ef562dfc435f6ac9e40ae6b54ce8a0a4.jpg"],
  ["Tesla Model S Plaid", "0–100 km/h w 1,99 s!", "https://bulletproofautomotive.com/wp-content/uploads/2025/01/Black-Bagged-Tesla-Model-S-Plaid-Vossen-Hybrid-Forged-HFX-1-Wheels-in-Gloss-Black-Image-7.jpg"],
  ["Ford Mustang GT", "Amerykański muscle car", "https://images.fitmentindustries.com/web-compressed/1064502-1-2016-mustang-ford-gt-air-lift-performance-air-suspension-stance-sf-03-black.jpg"],
  ["Mazda MX-5", "Najpopularniejszy roadster świata", "https://nightride.pl/wp-content/uploads/2025/07/kolektor_1-scaled.jpg"]
];

const facts = [
  "Toyota Supra MK4 stała się legendą dzięki Szybcy i Wściekli!",
  "Tesla Model S Plaid jest szybsza niż swobodne spadanie!",
  "Porsche 911 jest produkowane od 1963 roku bez przerwy.",
  "Mazda MX-5 to najlepiej sprzedający się roadster w historii."
];

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [userName, setUserName] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);

  const dailyFact = facts[Math.floor(Math.random() * facts.length)];
  const filteredCars = cars.filter(car =>
    car[0].toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    const saved = localStorage.getItem('userName');
    if (saved) setUserName(saved);
  }, []);

  useEffect(() => {
    document.body.style.backgroundColor = isDarkMode ? '#121212' : '#f8f9fa';
    document.body.style.color = isDarkMode ? '#e0e0e0' : '#212529';
  }, [isDarkMode]);

  return (
    <div className={`app ${isDarkMode ? 'dark' : 'light'}`}>
      <Header />

      <main className="container">
        <WelcomeSearch
          userName={userName}
          setUserName={setUserName}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />

        <div className="fact-box">
          <strong>Ciekawostka dnia:</strong> {dailyFact}
        </div>

        <div className="cards-grid">
          {filteredCars.map((car, i) => (
            <CarCard key={i} name={car[0]} desc={car[1]} img={car[2]} />
          ))}
        </div>

        {filteredCars.length === 0 && (
          <p className="no-results">Nie znaleziono samochodu</p>
        )}
      </main>

  
      <div className="mode-toggle-fixed">
        <button onClick={() => setIsDarkMode(!isDarkMode)} className="mode-btn">
          {isDarkMode ? 'Jasny tryb' : 'Ciemny tryb'}
        </button>
      </div>
    </div>
  );
}

export default App;