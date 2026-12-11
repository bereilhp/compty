"use client";

import { useState } from "react";
import styles from "./QuestionRunner.module.css";

export default function QuestionRunner({
  questions,
  mode,
  onExit,
  onComplete,
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const question = questions[currentIndex];
  const selectedAnswer = answers[question.id];
  const isStudyMode = mode === "study";
  const hasAnswered = selectedAnswer !== undefined;
  const answeredCount = Object.keys(answers).length;
  const isLastQuestion = currentIndex === questions.length - 1;

  function chooseAnswer(optionIndex) {
    if (isStudyMode && hasAnswered) return;
    setAnswers((currentAnswers) => ({
      ...currentAnswers,
      [question.id]: optionIndex,
    }));
  }

  function goNext() {
    if (isLastQuestion) {
      onComplete(answers);
      return;
    }
    setCurrentIndex((index) => index + 1);
  }

  function goPrevious() {
    setCurrentIndex((index) => Math.max(0, index - 1));
  }

  return (
    <section className={styles.runner}>
      <div className={styles.sessionTop}>
        <div>
          <button className={styles.backLink} onClick={onExit} type="button">
            <span aria-hidden="true">←</span> End session
          </button>
        </div>
        <span
          className={`${styles.modeBadge} ${isStudyMode ? styles.studyBadge : styles.examBadge}`}
        >
          {isStudyMode ? "STUDY MODE" : "EXAM MODE"}
        </span>
      </div>

      <div className={styles.progressSection}>
        <div className={styles.progressLabels}>
          <span>
            QUESTION{" "}
            <strong>{String(currentIndex + 1).padStart(2, "0")}</strong>{" "}
            <span className={styles.progressTotal}>
              / {String(questions.length).padStart(2, "0")}
            </span>
          </span>
          <span>
            {answeredCount}{" "}
            <span className={styles.progressTotal}>ANSWERED</span>
          </span>
        </div>
        <div
          aria-label={`Question ${currentIndex + 1} of ${questions.length}`}
          className={styles.progressTrack}
          role="progressbar"
          aria-valuemax={questions.length}
          aria-valuemin={0}
          aria-valuenow={currentIndex + 1}
        >
          <span
            style={{
              width: `${((currentIndex + 1) / questions.length) * 100}%`,
            }}
          />
        </div>
      </div>

      <article className={styles.questionCard}>
        <div className={styles.questionMeta}>
          <span className={styles.domain}>{question.domain}</span>
        </div>
        <h1 className={styles.prompt}>{question.prompt}</h1>

        <div
          aria-label="Answer choices"
          className={styles.options}
          role="radiogroup"
        >
          {question.options.map((option, optionIndex) => {
            const isSelected = selectedAnswer === optionIndex;
            const isCorrectAnswer = optionIndex === question.answer;
            const showCorrect = isStudyMode && hasAnswered && isCorrectAnswer;
            const showIncorrect =
              isStudyMode && hasAnswered && isSelected && !isCorrectAnswer;
            const optionClass = [
              styles.option,
              isSelected && (!isStudyMode || !hasAnswered)
                ? styles.optionSelected
                : "",
              showCorrect ? styles.optionCorrect : "",
              showIncorrect ? styles.optionIncorrect : "",
            ]
              .filter(Boolean)
              .join(" ");

            return (
              <button
                aria-checked={isSelected}
                className={optionClass}
                disabled={isStudyMode && hasAnswered}
                key={option}
                onClick={() => chooseAnswer(optionIndex)}
                role="radio"
                type="button"
              >
                <span className={styles.optionLetter}>
                  {String.fromCharCode(65 + optionIndex)}
                </span>
                <span className={styles.optionText}>{option}</span>
                {showCorrect && (
                  <span className={styles.optionMark} aria-label="Correct">
                    ✓
                  </span>
                )}
                {showIncorrect && (
                  <span className={styles.optionMark} aria-label="Your answer">
                    ×
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {isStudyMode && hasAnswered && (
          <div
            className={`${styles.feedback} ${selectedAnswer === question.answer ? styles.feedbackCorrect : styles.feedbackIncorrect}`}
          >
            <span className={styles.feedbackIcon} aria-hidden="true">
              {selectedAnswer === question.answer ? "✓" : "×"}
            </span>
            <div>
              <p className={styles.feedbackTitle}>
                {selectedAnswer === question.answer
                  ? "That's right"
                  : "Not quite"}
              </p>
              <p className={styles.explanation}>{question.explanation}</p>
            </div>
          </div>
        )}
      </article>

      <div className={styles.navigation}>
        <button
          className={styles.previousButton}
          disabled={currentIndex === 0}
          onClick={goPrevious}
          type="button"
        >
          <span aria-hidden="true">←</span> Previous
        </button>
        <div className={styles.nextGroup}>
          {!isStudyMode && answeredCount < questions.length && (
            <span className={styles.unansweredHint}>
              {questions.length - answeredCount} unanswered
            </span>
          )}
          <button
            className={styles.nextButton}
            disabled={isStudyMode && !hasAnswered}
            onClick={goNext}
            type="button"
          >
            {isLastQuestion
              ? isStudyMode
                ? "See results"
                : "Submit test"
              : isStudyMode
                ? "Next question"
                : "Next question"}
            <span aria-hidden="true">{isLastQuestion ? "✓" : "→"}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
