import React, { useState } from 'react'
import DirectionButton from './DirectionButton'
import './NavigationBar.css'

const NavigationBar = () => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="nav-container">
            <div className={`hamburger ${isOpen ? 'open' : ''}`} onClick={() => setIsOpen(!isOpen)}>
                <span></span>
                <span></span>
                <span></span>
            </div>
            <nav className={isOpen ? "open" : ""}>
                <DirectionButton to='#home' text='Home' onClick={() => setIsOpen(false)} />
                <DirectionButton to='#about' text='About Me' onClick={() => setIsOpen(false)} />
                <DirectionButton to='#experience' text='Experience' onClick={() => setIsOpen(false)} />
                <DirectionButton to='#projects' text='Projects' onClick={() => setIsOpen(false)} />
                <DirectionButton to='#games' text='Games' onClick={() => setIsOpen(false)} />
            </nav>
        </div>
    )
}

export default NavigationBar