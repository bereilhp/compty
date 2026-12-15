import styles from "./ResultsPanel.module.css";

function answersMatch(selected, correct) {
  if (Array.isArray(correct)) {
    return (
      Array.isArray(selected) &&
      selected.length === correct.length &&
      selected.every((answer) => correct.includes(answer))
    );
  }

  return selected === correct;
}

function hasSelection(answer) {
  if (Array.isArray(answer)) return answer.length > 0;
  if (answer && typeof answer === "object") {
    return Object.keys(answer).length > 0;
  }
  return answer !== undefined;
}

function getResult(question, answer) {
  const answered = hasSelection(answer);

  if (question.type === "performance") {
    const correctParts = question.tasks.filter(
      (task) => answer?.[task.id] === task.answer,
    ).length;

    return {
      answered,
      fullyCorrect: correctParts === question.tasks.length,
      points: correctParts / question.tasks.length,
    };
  }

  const fullyCorrect = answersMatch(answer, question.answer);
  return { answered, fullyCorrect, points: fullyCorrect ? 1 : 0 };
}

function formatAnswer(question, answer) {
  if (!hasSelection(answer)) return "No answer";
  const indexes = Array.isArray(answer) ? answer : [answer];
  return indexes.map((index) => question.options[index]).join("; ");
}

function formatPoints(points) {
  return Number.isInteger(points) ? points : points.toFixed(1);
}

export default function ResultsPanel({ questions, answers, onRetake }) {
  const results = questions.map((question) =>
    getResult(question, answers[question.id]),
  );
  const correctCount = results.filter((result) => result.fullyCorrect).length;
  const answeredCount = results.filter((result) => result.answered).length;
  const unansweredCount = questions.length - answeredCount;
  const reviewCount = results.filter(
    (result) => result.answered && !result.fullyCorrect,
  ).length;
  const earnedPoints = results.reduce((sum, result) => sum + result.points, 0);
  const percentage = Math.round((earnedPoints / questions.length) * 100);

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
          <span className={styles.statCaption}>Fully correct</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statNumber}>
            {formatPoints(earnedPoints)}
            <span>/{questions.length}</span>
          </span>
          <span className={styles.statCaption}>Points earned</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statNumber}>{reviewCount}</span>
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
          const result = getResult(question, chosenAnswer);
          const wasSkipped = !result.answered;

          return (
            <article className={styles.reviewCard} key={question.id}>
              <div className={styles.reviewTopline}>
                <span className={styles.reviewNumber}>
                  QUESTION {String(index + 1).padStart(2, "0")}
                </span>
                <span className={styles.reviewDomain}>{question.domain}</span>
                {question.type === "performance" && (
                  <span className={styles.performanceTag}>
                    PERFORMANCE TASK
                  </span>
                )}
                <span
                  className={`${styles.resultPill} ${result.fullyCorrect ? styles.correctPill : wasSkipped ? styles.skippedPill : styles.incorrectPill}`}
                >
                  {result.fullyCorrect
                    ? "Correct"
                    : wasSkipped
                      ? "Skipped"
                      : "Review"}
                </span>
              </div>
              <h3 className={styles.reviewPrompt}>{question.prompt}</h3>

              {question.type === "performance" ? (
                <>
                  <div className={styles.reviewScenario}>
                    <span className={styles.scenarioReviewLabel}>Scenario</span>
                    <span>{question.scenario}</span>
                  </div>
                  <div className={styles.performanceReviewList}>
                    {question.tasks.map((task) => {
                      const taskAnswer = chosenAnswer?.[task.id];
                      const taskIsCorrect = taskAnswer === task.answer;

                      return (
                        <div
                          className={`${styles.performanceReviewTask} ${taskIsCorrect ? styles.performancePartCorrect : styles.performancePartReview}`}
                          key={task.id}
                        >
                          <p className={styles.performanceReviewPrompt}>
                            {task.prompt}
                          </p>
                          <p className={styles.answerLine}>
                            <span className={styles.answerLabel}>
                              Your response
                            </span>
                            <span
                              className={
                                taskIsCorrect
                                  ? styles.goodAnswer
                                  : styles.badAnswer
                              }
                            >
                              {taskAnswer === undefined
                                ? "No response"
                                : task.options[taskAnswer]}
                            </span>
                          </p>
                          {!taskIsCorrect && (
                            <p className={styles.answerLine}>
                              <span className={styles.answerLabel}>
                                Expected
                              </span>
                              <span className={styles.goodAnswer}>
                                {task.options[task.answer]}
                              </span>
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </>
              ) : (
                <>
                  <p className={styles.answerLine}>
                    <span className={styles.answerLabel}>Your answer</span>
                    <span
                      className={
                        result.fullyCorrect
                          ? styles.goodAnswer
                          : styles.badAnswer
                      }
                    >
                      {formatAnswer(question, chosenAnswer)}
                    </span>
                  </p>
                  {!result.fullyCorrect && (
                    <p className={styles.answerLine}>
                      <span className={styles.answerLabel}>
                        {Array.isArray(question.answer)
                          ? "Correct answers"
                          : "Correct answer"}
                      </span>
                      <span className={styles.goodAnswer}>
                        {formatAnswer(question, question.answer)}
                      </span>
                    </p>
                  )}
                </>
              )}
              <p className={styles.reviewExplanation}>{question.explanation}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
