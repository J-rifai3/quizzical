import StartPage from './components/StartPage'
import { useState, useEffect } from 'react'
import QuestionPage from './components/QuestionPage'
import AnswerPage from './components/AnswerPage'

export default function App() {
    const [isStarted, setIsStarted] = useState(false);
    const [isOver, setIsOver] = useState(false);
    const [quizData, setQuizData] = useState("");
    const [dataLoaded, setDataLoaded] = useState(false);
    const [correctIndeces, setCorrectIndeces] = useState([]);
    const [guessedIndeces, setGuessedIndeces] = useState([]);

    const correctAnswers = correctIndeces.reduce((acc, currIndex, i) => {
        if (guessedIndeces[i] == currIndex) {
            acc++;
        }
        return acc;
    }, 0)

    
    function startQuiz() {
        setIsStarted(true);
    }

    function restart() {
        setIsStarted(false);
        setDataLoaded(false);
        setIsOver(false);
    }

    function checkAnswers(event) {
        event.preventDefault();
        const formEl = event.currentTarget;
        const formData = new FormData(formEl);
        let correctIndecesTemp = [];
        let guessedIndecesTemp = [];
        for (let i = 0; i < 5; i++) {
            const stringValue = formData.get(`question${i}`).split(" ");
            const correctIndex = stringValue[0];
            const guessedIndex = stringValue[1];
            correctIndecesTemp[i] = correctIndex;
            guessedIndecesTemp[i] = guessedIndex;
        }
        setGuessedIndeces(guessedIndecesTemp);
        setCorrectIndeces(correctIndecesTemp);
        setIsOver(true);
    }
    
    useEffect(() => {
        async function fetchQuiz() {
            try {
                const response = await fetch("https://opentdb.com/api.php?amount=5");
                const data = await response.json();
                if (data.response_code == 0) {
                  setQuizData(data.results);
                  setDataLoaded(true);
                } else {

                }

            } catch (error) {
                console.error("Failed to fetch quiz:", error);
            }
        }
        
        if (isStarted) {
            fetchQuiz();
        }

    }, [isStarted]);

    return (
        <main>
            {!isStarted && <StartPage 
                isStarted={startQuiz}
            />}

            {!isOver && dataLoaded && <QuestionPage 
                quizData={quizData} 
                checkAnswers={checkAnswers}
            />}

            {isOver && dataLoaded && <AnswerPage 
                quizData={quizData} 
                restart={restart} 
                correctAnswers={correctAnswers} 
                correctIndeces={correctIndeces}
                guessedIndeces={guessedIndeces}
            />}

            {isStarted && !dataLoaded && 
            <div className="loading-div">
                <p className="loading">Loading...</p>
                <i className="fa-solid fa-spinner"></i>
            </div>}
        </main>
    )
}