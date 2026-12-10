import { Link } from "react-router-dom";
import { LuCheck } from "react-icons/lu";
import Card from "../../../components/console/Card";
import PeepAvatar from "../../../components/fx/PeepAvatar";
import { questions } from "../data";
import { useStudio, waitingCount } from "../store";

const QuestionsPreview = () => {
  const state = useStudio();
  const waiting = waitingCount(state);
  return (
    <Card
      title="Questions"
      subtitle={
        waiting
          ? `${waiting} waiting, you usually reply in 6 hours`
          : "All answered, you usually reply in 6 hours"
      }
      action={
        <Link
          to="/studio/questions"
          className="text-xs font-semibold text-primary hover:text-primary-hover"
        >
          Open all
        </Link>
      }
    >
      <ul className="grid gap-3 md:grid-cols-3">
        {[questions[0], questions[1], questions[4]].map((q) => (
          <li
            key={q.id}
            className={`flex gap-3 rounded-2xl bg-bg-grey p-4 ${state.answers[q.id] ? "opacity-60" : ""}`}
          >
            <PeepAvatar seed={q.name} size={36} />
            <div className="flex min-w-0 flex-1 flex-col">
              <p className="flex items-baseline gap-2 text-sm">
                <span className="font-medium text-text-primary">{q.name}</span>
                <span className="ml-auto shrink-0 text-[11px] text-text-muted">
                  {q.asked}
                </span>
              </p>
              <p className="truncate text-[11px] text-text-muted">
                Lesson {q.lesson}, {q.lessonTitle}
              </p>
              <p className="mb-3 mt-1.5 text-sm leading-snug text-text-secondary">
                {q.text}
              </p>
              {state.answers[q.id] ? (
                <p className="mt-auto flex items-center gap-1 pt-3 text-xs font-medium text-success">
                  <LuCheck /> Answered
                </p>
              ) : (
                <Link
                  to="/studio/questions"
                  className="mt-auto inline-flex h-8 w-fit items-center rounded-lg bg-white px-3 ring-1 ring-lightborder text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
                >
                  Reply
                </Link>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
};

export default QuestionsPreview;
