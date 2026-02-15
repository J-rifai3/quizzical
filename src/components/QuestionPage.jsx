import Question from './Question'

export default function QuestionPage(props) {
    
    const data = props.quizData; 


    return (
        <section className="question-page">
            <form onSubmit={props.checkAnswers} method="post">
                <Question num={0} question={data[0]}/>
                <Question num={1} question={data[1]}/>
                <Question num={2} question={data[2]}/>
                <Question num={3} question={data[3]}/>
                <Question num={4} question={data[4]}/>
                <button>Check answers</button>
            </form>
        </section>
    )
}