import { useState } from 'react';
import News from './components/News';
import './App.css';


function App() {
  const [category, setCategory] = useState('general');
  const [theme, setTheme] = useState('light');
  const categories = [
    { key: 'general', label: 'General' },
    { key: 'sports', label: 'Sports' },
    { key: 'technology', label: 'Technology' },
    { key: 'entertainment', label: 'Entertainment' },
    { key: 'health', label: 'Health' },
    { key: 'science', label: 'Science' },
  ];

  const handleThemeToggle = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className={`App basic-theme-${theme}`}> 
      <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '12px' }}>
        <label style={{ fontWeight: 'bold', marginRight: '8px' }}>
          {theme === 'dark' ? 'Dark' : 'Light'} Mode
        </label>
        <input
          type="checkbox"
          checked={theme === 'dark'}
          onChange={handleThemeToggle}
          style={{ width: '20px', height: '20px' }}
        />
      </div>
      <header className="news-header">
        <h1 className="news-app-title">News Application</h1>
      </header>
      <nav className="category-nav">
        {categories.map((cat) => (
          <button
            key={cat.key}
            className={`category-btn${category === cat.key ? ' active' : ''}`}
            onClick={() => setCategory(cat.key)}
          >
            {cat.label}
          </button>
        ))}
      </nav>
      <main className="news-main">
        <News category={category} />
      </main>
    </div>
  );
}

export default App;
