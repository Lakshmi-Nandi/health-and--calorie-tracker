import { useEffect, useState } from 'react';
import './SuggestionCard.css';

const SuggestionCard = ({ token }) => {
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchSuggestions(); }, []);

  const fetchSuggestions = async () => {
    try {
      const today = new Date().toISOString().split('T')[0];
      const res = await fetch(`http://localhost:5000/api/aisuggestion/${today}`, {
        headers: { 'x-auth-token': token }
      });
      setSuggestions(await res.json());
      setLoading(false);
    } catch {
      setSuggestions(["Unable to load suggestions"]);
      setLoading(false);
    }
  };

  return (
    <div className="suggestion-card">
      <h2>🧠 AI Health Suggestions</h2>
      {loading ? (
        <div className="loading">Loading suggestions...</div>
      ) : (
        <ul>
          {suggestions.map((tip, i) => (<li key={i}>{tip}</li>))}
        </ul>
      )}
    </div>
  );
};

export default SuggestionCard;
