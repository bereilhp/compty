"use client";

import { useState } from "react";
import styles from "./QuestionRunner.module.css";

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

function hasResponse(question, answer) {
  if (question.type === "performance") {
    return question.tasks.some((task) => answer?.[task.id] !== undefined);
  }

  return Array.isArray(answer) ? answer.length > 0 : answer !== undefined;
}

function canCheckAnswer(question, answer) {
  if (question.type === "performance") {
    return question.tasks.every((task) => answer?.[task.id] !== undefined);
  }

  if (Array.isArray(question.answer)) {
    return Array.isArray(answer) && answer.length === question.answer.length;
  }

  return answer !== undefined;
}

function isQuestionCorrect(question, answer) {
  if (question.type === "performance") {
    return question.tasks.every((task) => answer?.[task.id] === task.answer);
  }

  return answersMatch(answer, question.answer);
}

function getCorrectTaskCount(question, answer) {
  return question.tasks.filter((task) => answer?.[task.id] === task.answer)
    .length;
}

function getModeLabel(mode) {
  if (mode === "quick10") return "MINI MODE";
  if (mode === "quick30") return "SMALL MODE";
  return mode === "study" ? "STUDY MODE" : "EXAM MODE";
}

export default function QuestionRunner({
  questions,
  mode,
  onExit,
  onComplete,
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [checkedAnswers, setCheckedAnswers] = useState({});
  const question = questions[currentIndex];
  const selectedAnswer = answers[question.id];
  const isPerformance = question.type === "performance";
  const isMultipleResponse = !isPerformance && Array.isArray(question.answer);
  const isStudyMode = mode === "study";
  const hasSelection = hasResponse(question, selectedAnswer);
  const needsCheck = isPerformance || isMultipleResponse;
  const hasAnswered =
    isStudyMode && needsCheck
      ? checkedAnswers[question.id] === true
      : hasSelection;
  const isCorrect = isQuestionCorrect(question, selectedAnswer);
  const answeredCount = questions.filter((item) => {
    const answer = answers[item.id];
    const selected = hasResponse(item, answer);
    const itemNeedsCheck =
      item.type === "performance" || Array.isArray(item.answer);
    return (
      selected && (!isStudyMode || !itemNeedsCheck || checkedAnswers[item.id])
    );
  }).length;
  const isLastQuestion = currentIndex === questions.length - 1;

  function chooseAnswer(optionIndex) {
    if (isStudyMode && hasAnswered) return;

    setAnswers((currentAnswers) => {
      if (!isMultipleResponse) {
        return { ...currentAnswers, [question.id]: optionIndex };
      }

      const currentSelection = currentAnswers[question.id] ?? [];
      const nextSelection = currentSelection.includes(optionIndex)
        ? currentSelection.filter((item) => item !== optionIndex)
        : [...currentSelection, optionIndex].sort((a, b) => a - b);
      return { ...currentAnswers, [question.id]: nextSelection };
    });
  }

  function chooseTaskAnswer(taskId, optionIndex) {
    if (isStudyMode && hasAnswered) return;

    setAnswers((currentAnswers) => ({
      ...currentAnswers,
      [question.id]: {
        ...currentAnswers[question.id],
        [taskId]: optionIndex,
      },
    }));
  }

  function checkAnswer() {
    if (canCheckAnswer(question, selectedAnswer)) {
      setCheckedAnswers((current) => ({ ...current, [question.id]: true }));
    }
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
          {getModeLabel(mode)}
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
          {isPerformance ? (
            <span className={styles.responseHint}>Performance task</span>
          ) : (
            isMultipleResponse && (
              <span className={styles.responseHint}>
                Select {question.answer.length}
              </span>
            )
          )}
        </div>
        <h1 className={styles.prompt}>{question.prompt}</h1>

        {isPerformance ? (
          <>
            <div className={styles.scenarioPanel}>
              <p className={styles.scenarioLabel}>Scenario</p>
              <p className={styles.scenarioText}>{question.scenario}</p>
              {question.exhibit && (
                <pre className={styles.exhibit}>{question.exhibit}</pre>
              )}
            </div>

            <div className={styles.performanceTasks}>
              {question.tasks.map((task, index) => {
                const taskAnswer = selectedAnswer?.[task.id];
                const taskIsCorrect = taskAnswer === task.answer;
                const taskClass = [
                  styles.performanceTask,
                  isStudyMode && hasAnswered
                    ? taskIsCorrect
                      ? styles.taskCorrect
                      : styles.taskIncorrect
                    : "",
                ]
                  .filter(Boolean)
                  .join(" ");

                return (
                  <label className={taskClass} key={task.id}>
                    <span className={styles.taskPrompt}>
                      <span className={styles.taskNumber}>
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {task.prompt}
                    </span>
                    <select
                      className={styles.taskSelect}
                      disabled={isStudyMode && hasAnswered}
                      onChange={(event) =>
                        chooseTaskAnswer(task.id, Number(event.target.value))
                      }
                      value={taskAnswer ?? ""}
                    >
                      <option disabled value="">
                        Choose a response
                      </option>
                      {task.options.map((option, optionIndex) => (
                        <option key={option} value={optionIndex}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {isStudyMode && hasAnswered && (
                      <span className={styles.taskFeedback}>
                        {taskIsCorrect
                          ? "Correct"
                          : `Expected: ${task.options[task.answer]}`}
                      </span>
                    )}
                  </label>
                );
              })}
            </div>
          </>
        ) : (
          <fieldset className={styles.options}>
            <legend className={styles.optionsLegend}>Answer choices</legend>
            {question.options.map((option, optionIndex) => {
              const isSelected = isMultipleResponse
                ? (selectedAnswer ?? []).includes(optionIndex)
                : selectedAnswer === optionIndex;
              const isCorrectAnswer = Array.isArray(question.answer)
                ? question.answer.includes(optionIndex)
                : optionIndex === question.answer;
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
                  aria-pressed={isSelected}
                  className={optionClass}
                  disabled={isStudyMode && hasAnswered}
                  key={option}
                  onClick={() => chooseAnswer(optionIndex)}
                  type="button"
                >
                  <span className={styles.optionLetter}>
                    {String.fromCharCode(65 + optionIndex)}
                  </span>
                  <span className={styles.optionText}>{option}</span>
                  {showCorrect && (
                    <span aria-hidden="true" className={styles.optionMark}>
                      ✓
                    </span>
                  )}
                  {showIncorrect && (
                    <span aria-hidden="true" className={styles.optionMark}>
                      ×
                    </span>
                  )}
                  {isSelected && !isStudyMode && (
                    <span aria-hidden="true" className={styles.optionMark}>
                      ✓
                    </span>
                  )}
                </button>
              );
            })}
          </fieldset>
        )}

        {isStudyMode && needsCheck && !hasAnswered && (
          <button
            className={`${styles.nextButton} ${styles.checkAnswerButton}`}
            disabled={!canCheckAnswer(question, selectedAnswer)}
            onClick={checkAnswer}
            type="button"
          >
            Check answer <span aria-hidden="true">✓</span>
          </button>
        )}

        {isStudyMode && hasAnswered && (
          <div
            className={`${styles.feedback} ${isCorrect ? styles.feedbackCorrect : styles.feedbackIncorrect}`}
          >
            <span className={styles.feedbackIcon} aria-hidden="true">
              {isCorrect ? "✓" : "×"}
            </span>
            <div>
              <p className={styles.feedbackTitle}>
                {isCorrect ? "That's right" : "Not quite"}
              </p>
              {isPerformance && !isCorrect && (
                <p className={styles.explanation}>
                  {getCorrectTaskCount(question, selectedAnswer)} of{" "}
                  {question.tasks.length} task parts are correct.
                </p>
              )}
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
              : "Next question"}
            <span aria-hidden="true">{isLastQuestion ? "✓" : "→"}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
