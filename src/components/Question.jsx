import { decode } from 'html-entities';

export default function Question(props) {
    
    const num = props.num;
    const question = props.question;
    const correctAnswer = question.correct_answer;
    const incorrectAnswers = question.incorrect_answers;
    let correctIndex;
    const answerArr = getAnswerArr();

    function getAnswerArr() {
      const randIndex = Math.floor(Math.random() * 4);
      correctIndex = randIndex;
      const newArr = [...incorrectAnswers];
      newArr.splice(randIndex, 0, correctAnswer);
      return newArr;
    }

    const answerEls = answerArr.map((el, index) => {
     
      return (
          <section key={index}>
              <input id={`opt${index}-${num}`} type="radio" name={`question${num}`} value={`${correctIndex} ${index}`}/>
              <label htmlFor={`opt${index}-${num}`}>{decode(el)}</label>
          </section>
      )
    })
    
    return (
        <section className="question">
            <p>{decode(question.question)}</p>
            <div className="radio-group">
                {answerEls}
            </div>
        </section>
    )
}