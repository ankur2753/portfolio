import React, { useState } from 'react'
import './Card.css'

interface CardProps { 
    Heading: React.JSX.Element | string, 
    footer: React.JSX.Element | string, 
    content: string,
    backContent?: string,
    pills?: string[],
    link?: string,
    linkLabel?: string,
    secondaryLink?: string,
    secondaryLinkLabel?: string
}

const Card: React.FC<CardProps> = ({
    Heading,
    content,
    footer,
    backContent,
    pills,
    link,
    linkLabel = 'View on GitHub',
    secondaryLink,
    secondaryLinkLabel = 'GitHub'
}) => {
    const [isFlipped, setIsFlipped] = useState(false);
    const [isTouched, setIsTouched] = useState(false);

    return (
        <div 
            className={`card-container ${isFlipped ? 'flipped' : ''} ${isTouched ? 'touched' : ''}`} 
            onClick={() => setIsFlipped(!isFlipped)}
            onTouchStart={() => setIsTouched(true)}
            onTouchEnd={() => setIsTouched(false)}
            onTouchCancel={() => setIsTouched(false)}
        >
            <div className="card-inner">
                <div className="card card-front">
                    <div className="content">
                        <p className="heading">{Heading}</p>
                        <p className="para">{content}</p>
                        <button className="btn">{footer}</button>
                    </div>
                </div>
                <div className="card card-back">
                    <div className="content">
                        <p className="heading">{Heading}</p>
                        <p className="para">{backContent}</p>
                        <div className="pills">
                            {pills?.map(pill => <span key={pill} className="pill">{pill}</span>)}
                        </div>
                        {(link || secondaryLink) && (
                            <div className="card-links">
                                {link && (
                                    <a
                                        className="btn"
                                        href={link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        {linkLabel}
                                    </a>
                                )}
                                {secondaryLink && (
                                    <a
                                        className="btn"
                                        href={secondaryLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        {secondaryLinkLabel}
                                    </a>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Card