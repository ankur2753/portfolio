import React from 'react';
import './DirectionButton.css';

interface DirectionButtonProps {
    text: string;
    to: string;
    onClick?: () => void;
}

const DirectionButton: React.FC<DirectionButtonProps> = ({ text, to, onClick }) => {
    return (
        <a className="button" href={to} onClick={onClick}>
            {text}
        </a>
    );
};

export default DirectionButton;
