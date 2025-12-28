import React, { useEffect, useState } from 'react'

function QuestionTimer({TIME, handleSkipAns}) {
  const [currentProgress, setCurrentProgress] = useState(TIME);
  useEffect(() => {
    let timeout = setTimeout(handleSkipAns,TIME);
   return () => clearTimeout(timeout);
  },[TIME,handleSkipAns]);
  useEffect(() => {
   
    let progressInterval = setInterval(() => {
        setCurrentProgress((preState) => {
            return preState - 1000;
        })
    },1000);

    return () => clearInterval(progressInterval);
  },[currentProgress])

    return (
        <>
        <progress id='question-time' max={TIME} value={currentProgress}/>
        </>
    )
}

export default QuestionTimer
