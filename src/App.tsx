import { useEffect, useState } from 'react';
import { supabase } from './lib/supabase';
import './App.css';

function App() {
  const [session, setSession] = useState<any>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Longe</h1>
        <p>Longevity & High Performance</p>
      </header>

      <main className="dashboard-grid">
        <section className="card">
          <h2>Trainings</h2>
          <p className="placeholder-text">Track your workouts</p>
          <div className="stat-preview">0 Sessions</div>
        </section>

        <section className="card">
          <h2>Hormones</h2>
          <p className="placeholder-text">Cortisol & Testosterone</p>
          <div className="stat-preview">Last: --</div>
        </section>

        <section className="card">
          <h2>Objectives</h2>
          <p className="placeholder-text">High Mountain Goals</p>
          <div className="stat-preview">Next: Aconcagua</div>
        </section>
      </main>

      {!session && (
        <div className="auth-helper">
          <p>Not signed in. Connect Supabase Auth to track your data.</p>
        </div>
      )}
    </div>
  );
}

export default App;
