import { createContext, useContext, useEffect, useState } from 'react';

const TachesContext = createContext(null);

export function TachesProvider({ children }) {
  const [taches,  setTaches]  = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=30');
        if (!res.ok) throw new Error();
        setTaches(await res.json());
      } catch {
        setError('Impossible de charger les tâches.');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const toggleTache = (id) =>
    setTaches(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));

  const todoCount = taches.filter(t => !t.completed).length;

  return (
    <TachesContext.Provider value={{ taches, loading, error, toggleTache, todoCount }}>
      {children}
    </TachesContext.Provider>
  );
}

export const useTaches = () => useContext(TachesContext);
