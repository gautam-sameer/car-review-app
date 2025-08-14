import { useState } from "react";
import { API_BASE_URL } from "./config";

function App() {
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [cars, setCars] = useState([]);

  // Add a new car
  const handleAddCar = async () => {
    if (!make || !model || !year) return;
    try {
      await fetch(`${API_BASE_URL}/cars`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ make, model, year }),
      });
      setMake("");
      setModel("");
      setYear("");
    } catch (err) {
      console.error("Error adding car:", err);
    }
  };

  // Fetch cars only when Search button is clicked
  const handleSearch = async () => {
    try {
      if (!searchTerm.trim()) {
        setCars([]); // Optional: clear list if search term is empty
        return;
      }
      const res = await fetch(`${API_BASE_URL}/cars?q=${searchTerm}`);
      const data = await res.json();
      setCars(data);
    } catch (err) {
      console.error("Error fetching cars:", err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Car Detail Storing & Reviewing App</h1>
      
      <h2>Add Car</h2>
      <input placeholder="Make" value={make} onChange={e => setMake(e.target.value)} />
      <input placeholder="Model" value={model} onChange={e => setModel(e.target.value)} />
      <input placeholder="Year" value={year} onChange={e => setYear(e.target.value)} />
      <button onClick={handleAddCar}>Add Car</button>

      <h2>Search Car</h2>
      <input
        placeholder="Search..."
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>

      <h2>Results</h2>
      <ul>
        {cars.map((car) => (
          <li key={car.id}>
            {car.make} {car.model} ({car.year})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;