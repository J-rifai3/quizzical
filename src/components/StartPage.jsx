export default function StartPage(props) {
    
    return (
        <section className="start-page">
            <h1>Quizzical</h1>
            <p>Be the champion of guessing</p>
            <button onClick={props.isStarted}>Start quiz</button>
        </section>
    )
}