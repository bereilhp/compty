import { useState } from "react";
import styles from "./ExamSetup.module.css";

export default function ExamSetup({
  exams,
  selectedExamId,
  onSelectExam,
  onStart,
}) {
  const [mode, setMode] = useState("study");

  return (
    <section className={styles.setup}>
      <div className={styles.intro}>
        <h1>Ready to practice?</h1>
      </div>

      <p className={styles.sectionLabel}>Exam</p>
      <div className={styles.examGrid}>
        {exams.map((exam) => (
          <button
            aria-pressed={selectedExamId === exam.id}
            className={`${styles.examCard} ${selectedExamId === exam.id ? styles.examSelected : ""}`}
            key={exam.id}
            onClick={() => onSelectExam(exam.id)}
            type="button"
          >
            <span className={styles.examIcon} aria-hidden="true">
              A+
            </span>
            <span className={styles.examInfo}>
              <span className={styles.examName}>
                {exam.name.replace("CompTIA ", "")}
              </span>
              <span className={styles.examMeta}>
                {exam.questionCount} questions · {exam.domains.length} domains
              </span>
            </span>
            <span className={styles.check} aria-hidden="true">
              {selectedExamId === exam.id ? "✓" : ""}
            </span>
          </button>
        ))}
      </div>

      <p className={styles.sectionLabel}>Mode</p>
      <div className={styles.modeGrid}>
        <button
          aria-pressed={mode === "study"}
          className={`${styles.modeCard} ${mode === "study" ? styles.modeSelected : ""}`}
          onClick={() => setMode("study")}
          type="button"
        >
          <span
            className={`${styles.modeIcon} ${styles.studyIcon}`}
            aria-hidden="true"
          >
            ✳
          </span>
          <span className={styles.modeCopy}>
            <span className={styles.modeTitle}>Study mode</span>
            <span className={styles.modeDescription}>
              See the answer and explanation after each question.
            </span>
          </span>
          <span className={styles.check} aria-hidden="true">
            {mode === "study" ? "✓" : ""}
          </span>
        </button>
        <button
          aria-pressed={mode === "exam"}
          className={`${styles.modeCard} ${mode === "exam" ? styles.modeSelected : ""}`}
          onClick={() => setMode("exam")}
          type="button"
        >
          <span
            className={`${styles.modeIcon} ${styles.examModeIcon}`}
            aria-hidden="true"
          >
            ◷
          </span>
          <span className={styles.modeCopy}>
            <span className={styles.modeTitle}>Exam mode</span>
            <span className={styles.modeDescription}>
              Answer first. Review everything at the end.
            </span>
          </span>
          <span className={styles.check} aria-hidden="true">
            {mode === "exam" ? "✓" : ""}
          </span>
        </button>
      </div>

      <div className={styles.startRow}>
        <button
          className={styles.startButton}
          disabled={!selectedExamId}
          onClick={() => onStart(mode)}
          type="button"
        >
          Start {mode === "study" ? "study mode" : "exam mode"}
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </section>
  );
}
