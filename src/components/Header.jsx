import React from 'react'
import quizlogo from '../assets/quiz-logo.png';
function Header() {
    return (
        <>
        <header>
            <img src={quizlogo} alt='React Quiz logo'/>
            <h1>React Quiz</h1>
        </header>
        </>
    )
}

export default Header
