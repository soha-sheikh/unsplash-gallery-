import { useState } from 'react';
import { usePhotos } from './hooks/usePhotos';
import Gallery from './components/Gallery';

const CATEGORIES = ["Nature", "Mountains", "Trees", "Flowers", "Food", "Technology"];

export default function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [query, setQuery] = useState("nature");
  const { photos, loading } = usePhotos(query);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      setQuery(searchTerm);
    }
  };

  return (
    <div style={s.page}>
      <h1 style={s.heading}>Photo Gallery</h1>

      <div style={s.buttonContainer}>
        {CATEGORIES.map((cat) => (
          <button key={cat} onClick={() => setQuery(cat)} style={s.button}>
            {cat}
          </button>
        ))}
      </div>
      
      <form onSubmit={handleSearch} style={s.form}>
        <input 
          type="text" 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Type Something"
          style={s.input}
        />
        <button type="submit" style={s.searchBtn}>Search</button>
      </form>

      {loading ? <p style={s.msg}>Loading...</p> : <Gallery photos={photos} />}
    </div>
  );
}

const s = {
  page: { background: "#111", minHeight: "100vh", padding: "2rem", fontFamily: "sans-serif", color: "#fff" },
  heading: { textAlign: "center", marginBottom: "2rem", fontSize: "3rem" },
  buttonContainer: { display: 'flex', justifyContent: 'center', gap: '15px', marginBottom: '2rem', flexWrap: 'wrap' },
  button: { padding: '1rem 2rem', fontSize: '1rem', cursor: 'pointer', background: '#333', color: '#fff', border: '1px solid #555', borderRadius: '8px' },
  form: { textAlign: 'center', marginBottom: '3rem' },
  input: { padding: '1rem', width: '350px', fontSize: '1rem', borderRadius: '8px', border: 'none' },
  searchBtn: { marginLeft: '1rem', padding: '1rem 2rem', fontSize: '1rem', cursor: 'pointer', borderRadius: '8px' },
  msg: { textAlign: "center", color: "#aaa", fontSize: '1.5rem' },
};