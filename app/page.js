import PracticeApp from "@/components/PracticeApp/PracticeApp";
import examIndex from "@/data/exams/index.json";
import core1QuestionBank from "@/data/exams/comptia-a-plus-core-1.json";
import core2QuestionBank from "@/data/exams/comptia-a-plus-core-2.json";

export default function Home() {
  return (
    <PracticeApp
      exams={examIndex.exams}
      questionBanks={{
        [core1QuestionBank.examId]: core1QuestionBank.questions,
        [core2QuestionBank.examId]: core2QuestionBank.questions,
      }}
    />
  );
}
