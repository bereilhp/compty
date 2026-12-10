import PracticeApp from "@/components/PracticeApp/PracticeApp";
import examIndex from "@/data/exams/index.json";
import questionBank from "@/data/exams/comptia-a-plus-core-1.json";

export default function Home() {
  return (
    <PracticeApp
      exams={examIndex.exams}
      questionBanks={{ [questionBank.examId]: questionBank.questions }}
    />
  );
}
