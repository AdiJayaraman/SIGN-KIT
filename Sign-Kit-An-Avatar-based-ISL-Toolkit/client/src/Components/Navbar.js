import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import logo from '../Assets/logo.png'

function Navbar() {
    const { pathname } = useLocation();

    const link = (to, label) => (
        <li className="nav-item">
            <Link
                to={to}
                className={`nav-link-custom nav-link ${pathname === to ? 'active' : ''}`}
            >
                {label}
            </Link>
        </li>
    );

    return (
        <nav className="navbar navbar-dark navbar-expand-lg fixed-top navbar-glass py-0" id="mainNav">
            <div className="container-fluid px-4 px-lg-5">
                <Link to='/sign-kit/convert' className="navbar-brand d-flex align-items-center gap-2 py-3">
                    <img src={logo} width="28" height="28" className="d-inline-block" alt="Logo" style={{ borderRadius: 6 }} />
                    <span className="navbar-brand-text">AI Sign Translator</span>
                </Link>

                <button
                    className="navbar-toggler border-0"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarResponsive"
                    aria-controls="navbarResponsive"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                    style={{ boxShadow: 'none' }}
                >
                    <span className="navbar-toggler-icon" />
                </button>

                <div className="collapse navbar-collapse" id="navbarResponsive">
                    <ul className="navbar-nav ms-auto my-2 my-lg-0 gap-1">
                        {link('/sign-kit/convert',     'Convert')}
                        {link('/sign-kit/learn-sign',  'Learn Sign')}
                        {link('/sign-kit/detect-sign', 'Detect Sign')}
                    </ul>
                </div>
            </div>
        </nav>
    )
}

export default Navbar