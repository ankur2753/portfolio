import React from 'react';
import Card from '../components/Card';
import './GameSection.css';

const GameSection: React.FC = () => {
    return (
        <div className='games-section'>
            <h2>Games</h2>
            <p className='games-intro'>
                Browser games I am building as standalone repos. Click any card for details and links.
            </p>
            <div className='games-container'>
                <Card
                    Heading="One Button Game (Dice Defense)"
                    content='One-button 2D grid survival game where every die roll swaps your auto-weapon.'
                    footer={'In Development'}
                    backContent='Press one button (or Space) to roll a die and switch between Pea Shooter, Machine Gun, Spinning Sword, Bubblegum, Laser Beam, and Nova Burst while colorful enemy dots close in.'
                    pills={['TypeScript', 'React', 'Canvas', 'Vite']}
                    link='https://ankur2753.github.io/one-button-game/'
                    linkLabel='Play Live'
                    secondaryLink='https://github.com/ankur2753/one-button-game'
                    secondaryLinkLabel='GitHub'
                />
                <Card
                    Heading="Breakout Game"
                    content='Classic brick-breaker arcade game in vanilla JavaScript.'
                    footer={'Playable'}
                    backContent='Simple HTML5 Canvas breakout game adapted with custom tweaks and hosted on GitHub Pages.'
                    pills={['JavaScript', 'HTML5', 'CSS3', 'Canvas']}
                    link='https://ankur2753.github.io/BreakoutGame/'
                    linkLabel='Play Live'
                    secondaryLink='https://github.com/ankur2753/BreakoutGame'
                    secondaryLinkLabel='GitHub'
                />
            </div>
        </div>
    );
};

export default GameSection;
