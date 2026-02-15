import { decode } from 'html-entities';
import clsx from 'clsx';

export default function Answer(props) {

    const num = props.num;
    const question = props.question;
    const correctAnswer = question.correct_answer;
    const incorrectAnswers = question.incorrect_answers;
    const correctIndex = props.correctIndex;
    const guessedIndex = props.guessedIndex;
    const answerArr = getAnswerArr();

    function getAnswerArr() {
      const newArr = [...incorrectAnswers];
      newArr.splice(correctIndex, 0, correctAnswer);
      return newArr;
    }

    const answerEls = answerArr.map((el, index) => {
        const answerClass = clsx("", {
            "correct": correctIndex == index,
            "incorrect": correctIndex != guessedIndex && guessedIndex == index
        })

        const isGuessedClass = clsx("", {
            "not-guessed": guessedIndex != index
        })

        const classes = answerClass + " " + isGuessedClass

     
      return (
          <section key={index}>
              <input type="radio" name={`question${num}`} disabled/>
              <label className={classes}>{decode(el)}</label>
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