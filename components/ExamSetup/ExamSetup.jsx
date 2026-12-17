import { useState } from "react";
import styles from "./ExamSetup.module.css";

const modes = [
  {
    id: "quick10",
    icon: "✦",
    title: "Mini mode",
    description: "Up to 10 random questions from the full bank.",
  },
  {
    id: "quick30",
    icon: "▤",
    title: "Small mode",
    description: "Up to 30 random questions from the full bank.",
  },
  {
    id: "study",
    icon: "✎",
    title: "Study mode",
    description:
      "Up to 90 random questions from the bank, with answers and explanations as you go.",
  },
  {
    id: "exam",
    icon: "◷",
    title: "Exam mode",
    description:
      "Up to 90 random questions from the bank, followed by your score and review.",
  },
];

export default function ExamSetup({
  exams,
  selectedExamId,
  onSelectExam,
  onStart,
}) {
  const [mode, setMode] = useState("quick10");
  const selectedMode = modes.find((item) => item.id === mode);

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
              {exam.name.includes("Server+") ? "S+" : "A+"}
            </span>
            <span className={styles.examInfo}>
              <span className={styles.examName}>
                {exam.name.replace("CompTIA ", "")}
              </span>
              <span className={styles.examMeta}>
                {exam.questionCount} in bank · {exam.domains.length} domains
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
        {modes.map((item, index) => (
          <button
            aria-pressed={mode === item.id}
            className={`${styles.modeCard} ${mode === item.id ? styles.modeSelected : ""}`}
            key={item.id}
            onClick={() => setMode(item.id)}
            type="button"
          >
            <span
              className={`${styles.modeIcon} ${index === 2 ? styles.studyIcon : styles.examModeIcon}`}
              aria-hidden="true"
            >
              {item.icon}
            </span>
            <span className={styles.modeCopy}>
              <span className={styles.modeTitle}>{item.title}</span>
              <span className={styles.modeDescription}>{item.description}</span>
            </span>
            <span className={styles.check} aria-hidden="true">
              {mode === item.id ? "✓" : ""}
            </span>
          </button>
        ))}
      </div>

      <div className={styles.startRow}>
        <button
          className={styles.startButton}
          disabled={!selectedExamId}
          onClick={() => onStart(mode)}
          type="button"
        >
          Start {selectedMode.title}
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </section>
  );
}
