import PracticeApp from "@/components/PracticeApp/PracticeApp";
import core1QuestionBank from "@/data/exams/comptia-a-plus-core-1.json";
import core2QuestionBank from "@/data/exams/comptia-a-plus-core-2.json";
import serverQuestionBank from "@/data/exams/comptia-server-plus.json";
import examIndex from "@/data/exams/index.json";

export default function Home() {
  return (
    <PracticeApp
      exams={examIndex.exams}
      questionBanks={{
        [core1QuestionBank.examId]: core1QuestionBank.questions,
        [core2QuestionBank.examId]: core2QuestionBank.questions,
        [serverQuestionBank.examId]: serverQuestionBank.questions,
      }}
    />
  );
}
