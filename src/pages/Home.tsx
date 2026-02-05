import { useNavigate } from 'react-router-dom';

export function Home() {
    const navigate = useNavigate();

    return (
        <div className="page-container">
            <header className="page-header">
                <h1>Longe</h1>
                <p>Ready to climb?</p>
            </header>

            <div className="card" onClick={() => navigate('/program')} style={{ cursor: 'pointer' }}>
                <h3>Current Program</h3>
                <h2>Spartan Hardcore</h2>
                <p>Week 1 • Day 1</p>
                <button className="btn-primary" style={{ marginTop: '1rem', width: '100%' }}>
                    Continue Training
                </button>
            </div>

            <div className="stats-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
                <div className="card">
                    <h4>Ctl</h4>
                    <span className="stat-value">--</span>
                </div>
                <div className="card">
                    <h4>TSS</h4>
                    <span className="stat-value">--</span>
                </div>
            </div>
        </div>
    );
}
