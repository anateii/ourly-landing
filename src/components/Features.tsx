import GoalsCard from "./features/GoalsCard";
import CountdownCard from "./features/CountdownCard";
import TasksCard from "./features/TasksCard";
import CalendarCard from "./features/CalendarCard";
import FinancesCard from "./features/FinancesCard";
import MemoriesCard from "./features/MemoriesCard";
import NotesCard from "./features/NotesCard";

// The bento grid. Each card leads with what it does for the two of you (the
// h3), then says how. Each cell is a `.reveal` wrapper (rises in on scroll)
// around a `.card` (lifts on hover): two elements, because a scroll-driven
// animation on transform would otherwise override the hover transform.
export default function Features() {
  return (
    <section id="features" className="section" aria-labelledby="features-title">
      <div className="section-head reveal">
        <p className="kicker">Features</p>
        <h2 className="display" id="features-title">
          Everything that keeps you close, <span className="serif accent">wherever you both are.</span>
        </h2>
      </div>

      <div className="bento">
        <div className="reveal span-4">
          <GoalsCard />
        </div>
        <div className="reveal span-2">
          <CountdownCard />
        </div>
        <div className="reveal span-3">
          <CalendarCard />
        </div>
        <div className="reveal span-3">
          <FinancesCard />
        </div>
        <div className="reveal span-2">
          <TasksCard />
        </div>
        <div className="reveal span-2">
          <MemoriesCard />
        </div>
        <div className="reveal span-2">
          <NotesCard />
        </div>
      </div>
    </section>
  );
}
