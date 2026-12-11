import styles from "./ResultsPanel.module.css";

export default function ResultsPanel({ questions, answers, onRetake }) {
  const correctCount = questions.filter(
    (question) => answers[question.id] === question.answer,
  ).length;
  const answeredCount = Object.keys(answers).length;
  const unansweredCount = questions.length - answeredCount;
  const percentage = Math.round((correctCount / questions.length) * 100);

  return (
    <section className={styles.results}>
      <div className={styles.resultsHeading}>
        <div>
          <h1>Your results</h1>
        </div>
        <button
          className={styles.retakeButton}
          onClick={onRetake}
          type="button"
        >
          Start a new round <span aria-hidden="true">↗</span>
        </button>
      </div>

      <div className={styles.summaryCard}>
        <div className={styles.scoreBlock}>
          <span className={styles.score}>
            {percentage}
            <span>%</span>
          </span>
          <span className={styles.scoreCaption}>Overall score</span>
        </div>
        <div className={styles.summaryDivider} />
        <div className={styles.stat}>
          <span className={styles.statNumber}>
            {correctCount}
            <span>/{questions.length}</span>
          </span>
          <span className={styles.statCaption}>Correct</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statNumber}>
            {answeredCount - correctCount}
          </span>
          <span className={styles.statCaption}>To review</span>
        </div>
        {unansweredCount > 0 && (
          <div className={styles.stat}>
            <span className={styles.statNumber}>{unansweredCount}</span>
            <span className={styles.statCaption}>Skipped</span>
          </div>
        )}
      </div>

      <div className={styles.reviewHeading}>
        <div>
          <h2>Review your answers</h2>
        </div>
        <span className={styles.reviewCount}>{questions.length} QUESTIONS</span>
      </div>

      <div className={styles.reviewList}>
        {questions.map((question, index) => {
          const chosenAnswer = answers[question.id];
          const isCorrect = chosenAnswer === question.answer;
          const wasSkipped = chosenAnswer === undefined;

          return (
            <article className={styles.reviewCard} key={question.id}>
              <div className={styles.reviewTopline}>
                <span className={styles.reviewNumber}>
                  QUESTION {String(index + 1).padStart(2, "0")}
                </span>
                <span className={styles.reviewDomain}>{question.domain}</span>
                <span
                  className={`${styles.resultPill} ${isCorrect ? styles.correctPill : wasSkipped ? styles.skippedPill : styles.incorrectPill}`}
                >
                  {isCorrect ? "Correct" : wasSkipped ? "Skipped" : "Review"}
                </span>
              </div>
              <h3 className={styles.reviewPrompt}>{question.prompt}</h3>
              <p className={styles.answerLine}>
                <span className={styles.answerLabel}>Your answer</span>
                <span
                  className={isCorrect ? styles.goodAnswer : styles.badAnswer}
                >
                  {wasSkipped ? "No answer" : question.options[chosenAnswer]}
                </span>
              </p>
              {!isCorrect && (
                <p className={styles.answerLine}>
                  <span className={styles.answerLabel}>Correct answer</span>
                  <span className={styles.goodAnswer}>
                    {question.options[question.answer]}
                  </span>
                </p>
              )}
              <p className={styles.reviewExplanation}>{question.explanation}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
