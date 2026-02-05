import { Outlet, NavLink } from 'react-router-dom';
import { Mountain, LayoutDashboard, User } from 'lucide-react';
import './MobileLayout.css';

export function MobileLayout() {
    return (
        <div className="mobile-layout">
            <main className="mobile-content">
                <Outlet />
            </main>

            <nav className="mobile-nav">
                <NavLink to="/program" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
                    <Mountain size={24} />
                    <span>Program</span>
                </NavLink>
                <NavLink to="/" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
                    <LayoutDashboard size={24} />
                    <span>Home</span>
                </NavLink>
                <NavLink to="/profile" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
                    <User size={24} />
                    <span>Profile</span>
                </NavLink>
            </nav>
        </div>
    );
}
