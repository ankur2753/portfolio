import React from 'react'
import Card from '../components/Card'
import './ProjectSection.css'

const ProjectSection: React.FC = () => {
    return (
        <div className='project-section'>
            <h2>Projects</h2>
            <div className='project-container'>
                <Card
                    Heading="MotoLink"
                    content='Smart Connect-style Linux companion app for Motorola phones on Fedora.'
                    footer={'2026'}
                    backContent='GTK4 and Libadwaita desktop app with zero pip dependencies. Handles USB and Wi-Fi adb, scrcpy mirroring, single-app streaming, v4l2loopback webcam, file transfers, and clipboard sync on GNOME/Wayland.'
                    pills={['Python', 'GTK4', 'Libadwaita', 'scrcpy', 'Wayland']}
                    link='https://github.com/ankur2753/moto_connect_alternative_fedora'
                />
                <Card
                    Heading="AriseOS"
                    content='Offline-first Android habit, gym, and meal tracker with rank and XP progression.'
                    footer={'2026'}
                    backContent='Built in Kotlin with Room (SQLite) and Jetpack Glance widgets. Zero internet permission, OLED monochrome UI, meal photo logging, workout presets, and local JSON export via SAF.'
                    pills={['Kotlin', 'Android', 'Room', 'Jetpack Glance']}
                    link='https://github.com/ankur2753/daily_progress-tracker'
                />
                <Card
                    Heading="Multi-Agent TG Gateway"
                    content='Pub-sub Telegram router that decouples mobile control from personal AI agents.'
                    footer={'2026'}
                    backContent='Routes whitelisted Telegram commands over Redis Streams or AWS SQS to independent agents and streams responses back, keeping bot logic separate from agent code.'
                    pills={['Python', 'Redis Streams', 'AWS SQS', 'Telegram']}
                    link='https://github.com/ankur2753/my-personal-tg-bot'
                />
                <Card
                    Heading="Job Hunt Agent"
                    content='Automated job search, ATS resume tailoring, and browser apply workflows.'
                    footer={'2026'}
                    backContent='Generates 1-page A4 PDF resumes with Playwright and a provider-agnostic LLM layer. Falls back to screenshot-driven tool calling with human-in-the-loop Telegram prompts when scripted selectors break.'
                    pills={['Python', 'Playwright', 'LLMs', 'Redis']}
                    link='https://github.com/ankur2753/jobHunt'
                />
                <Card
                    Heading="Vanilla JS HomePage"
                    content='Offline-first browser homepage for notes and quotes.'
                    footer={'2020'}
                    backContent='Lightweight start page with local notes, live quotes, and a clock. Live on GitHub Pages.'
                    pills={['JavaScript', 'HTML5', 'CSS3']}
                    link='https://github.com/ankur2753/homePage'
                />
            </div>
        </div>
    )
}

export default ProjectSection