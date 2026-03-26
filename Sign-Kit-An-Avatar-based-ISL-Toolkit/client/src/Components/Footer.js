import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
    return (
        <footer className="footer-root">
            <div className="container">
                <div className="row g-5">

                    {/* Brand */}
                    <div className="col-md-4">
                        <span className="footer-brand">AI Sign Translator</span>
                        <p className="footer-text-dim mt-2">
                            An AI‑powered toolkit for converting speech and text into animated Indian Sign Language gestures using a real‑time 3D avatar.
                        </p>
                    </div>

                    {/* Pages */}
                    <div className="col-md-2 col-6">
                        <p className="footer-col-title">Pages</p>
                        <Link to='/sign-kit/convert'     className="footer-link-item">Convert</Link>
                        <Link to='/sign-kit/learn-sign'  className="footer-link-item">Learn Sign</Link>
                        <Link to='/sign-kit/detect-sign' className="footer-link-item">Detect Sign</Link>
                    </div>

                    {/* Creators */}
                    <div className="col-md-3 col-6">
                        <p className="footer-col-title">Creators</p>
                        <span className="footer-link-item">Adithya Jayaraman</span>
                        <span className="footer-link-item">Alister Lal</span>
                    </div>

                    {/* Tech */}
                    <div className="col-md-3">
                        <p className="footer-col-title">Built With</p>
                        <span className="footer-link-item">React 17 · Three.js</span>
                        <span className="footer-link-item">MediaPipe Hands</span>
                        <span className="footer-link-item">Web Speech API</span>
                        <span className="footer-link-item">Fingerpose</span>
                    </div>

                </div>

                <p className="footer-copy">
                    © 2026 AI Powered Sign Language Translator — Adithya Jayaraman &amp; Alister Lal
                </p>
            </div>
        </footer>
    )
}

export default Footer