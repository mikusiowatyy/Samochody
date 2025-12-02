import { useState, useEffect } from 'react';

function WelcomeSearch({ searchTerm, setSearchTerm }) {
  const [userName, setUserName] = useState('');

  
  useEffect(() => {
    const saved = localStorage.getItem('userName');
    if (saved) setUserName(saved);
  }, []);


  const handleNameChange = (e) => {
    const newName = e.target.value.trim();
    setUserName(newName);
    if (newName) {
      localStorage.setItem('userName', newName);
    } else {
      localStorage.removeItem('userName');
    }
  };

  return (
    <div className="top-bar">
    
      <input
        type="text"
        placeholder="Szukaj samochodu"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />

  
      <div className="name-box">
        <label>SIeman0: </label>
        <input
          type="text"
          value={userName}
          onChange={handleNameChange}
          placeholder="Wpisz imię"
          className="name-input"
        />
    
      </div>
    </div>
  );
}

export default WelcomeSearch;