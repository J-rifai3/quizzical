import Answer from './Answer.jsx'
import { useState, useEffect } from 'react'

export default function AnswerPage(props) {

    const [disabled, setDisabled] = useState(false);
    const data = props.quizData; 
    

    useEffect(() => {
        setDisabled(true);
        const timer = setTimeout(() => setDisabled(false), 5000);
        return () => clearTimeout(timer);
    }, []);



    return (
      <section className="answer-page">
                <Answer 
                  num={0} 
                  question={data[0]}
                  correctIndex={props.correctIndeces[0]}
                  guessedIndex={props.guessedIndeces[0]}
                />
                <Answer 
                  num={1} 
                  question={data[1]}
                  correctIndex={props.correctIndeces[1]}
                  guessedIndex={props.guessedIndeces[1]}
                />
                <Answer 
                  num={2} 
                  question={data[2]}
                  correctIndex={props.correctIndeces[2]}
                  guessedIndex={props.guessedIndeces[2]}
                />
                <Answer 
                  num={3} 
                  question={data[3]}
                  correctIndex={props.correctIndeces[3]}
                  guessedIndex={props.guessedIndeces[3]}
                />
                <Answer 
                  num={4} 
                  question={data[4]}
                  correctIndex={props.correctIndeces[4]}
                  guessedIndex={props.guessedIndeces[4]}
                />
                <div>
                  <p>You scored {props.correctAnswers}/5 correct answers</p>
                  <button onClick={props.restart} disabled={disabled}>Play again</button>
                </div>
        </section>
    )
}