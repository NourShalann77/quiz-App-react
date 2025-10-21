import React, { useRef } from 'react'
import './Quiz.css'
import { useState } from 'react'
import { data } from '../../assets/data'

const Quiz = () => {
let[index,setIndex]=React.useState(0);  
let [ questions, setQuestions]=useState(data[index]);
let[lock,setLock]=useState(false);
let [score,setScore]=useState(0);
let [result,setResult]=useState(false);
let Option1 =useRef(null)
let Option2 =useRef(null)
let Option3 =useRef(null)
let Option4 =useRef(null)
let options = [Option1,Option2,Option3,Option4];

const checkAnswer =(e,ans)=>{
  if(lock===false) {
  if(questions.ans===ans){
      e.target.classList.add('correct');
      setLock(true);
      setScore(prev=> prev+1);
  }else{
    e.target.classList.add('wrong');
    setLock(true);
    options[questions.ans -1].current.classList.add('correct');
  }
  }
}
const resetQuiz = () => {
  setIndex(0);
  setQuestions(data[0]);
  setLock(false);
  setScore(0);
  setResult(false);
};

const nextQuestion =()=>{
  if(lock===true){
    if( index===data.length -1){
      setResult(true);
      return 0;
    }
    setIndex (++index);
    setQuestions (data[index]);
    setLock(false);
    options.map ( (options)=>{
      options.current.classList.remove('correct','wrong');
      return null;
    })
}
}
  return (
    <div className='container'>
      <h1> Quiz App</h1>
        <hr /> 
        {result? <>  </> :<><h2>{index+1}. {questions.question}</h2>
      <ul>
        <li ref={Option1} onClick={(e) =>{checkAnswer(e,1)}}>{questions.option1}</li>
        <li ref={Option2} onClick={(e) =>{checkAnswer(e,2)}}>{questions.option2}</li>
        <li ref={Option3} onClick={(e)=>{checkAnswer(e,3)}}>{questions.option3}</li>
        <li ref={Option4} onClick={(e)=>{checkAnswer(e,4)}}>{questions.option4}</li>
      </ul>
      <button onClick={nextQuestion}>Next</button>
      <div className="index">{index+1} of {data.length} questions</div>
</>  
        } 
      {result?<>
      <h2>
        {`Your Score is ${score} out of ${data.length}`}
        <button onClick={resetQuiz}>reset</button>
        </h2>
        </>:<></>}
    </div>
  )
}
export default Quiz
