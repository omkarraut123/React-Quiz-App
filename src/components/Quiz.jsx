import React, { useCallback, useState } from 'react';
import QUESTIONS from '../questions.js';
import quizcompletedlogo from '../assets/quiz-complete.png';
import QuestionTimer from './QuestionTimer.jsx';


function Quiz() {
    const [quizAnswers, setQuizAnswers] = useState([]);
    const currentQuestion = quizAnswers.length;
    let quizCompleted = currentQuestion === QUESTIONS.length;
   
  
    
    function handleSelectAnswer(ans){
        setQuizAnswers((preState) => {
            return [...preState, ans];
        })
    }
   const handleTimeOut = useCallback(function handleTimeOut(){
         setQuizAnswers((preState) => {
            return [...preState, "No Answer selected"];
        });
     },[])

  const handleSkipAns = useCallback( () => handleTimeOut() ,[handleTimeOut])
   if(quizCompleted){
        return <div id='summary'>
            <img src={quizcompletedlogo} alt='quiz completed logo'/>
            <h2>Quiz Completed!</h2>
        </div>
    }
    let answers = [...QUESTIONS[currentQuestion]?.answers];
    answers.sort(() => Math.random() - 0.5);
    return (
        <>
       <div id='quiz'>
        <QuestionTimer TIME={30000} handleSkipAns = {handleTimeOut} key={currentQuestion}/>
         <div id='question'>            
            <h1>{QUESTIONS[currentQuestion].text}</h1>
            <ul id='answers'>
                {
                   answers?.map((ans) => (
                       <li key={ans} className='answer'>
                         <button onClick = {() => handleSelectAnswer(ans)}>{ans}</button>
                       </li>
                    ))
                }
            </ul>
        </div>
       </div>
        </>
    )
}

export default Quiz
