import { MotionConfig } from "framer-motion";
import { openIssues, useAdmin } from "../store";
import { RUN } from "./data";
import Issues from "./Issues";
import RunCard from "./RunCard";
import RunTable from "./RunTable";
import Waterfall from "./Waterfall";

const Payouts = () => {
  const state = useAdmin();
  const left = openIssues(state).length;

  const [lead, rest] = left
    ? [
        `${left} ${left === 1 ? "payout needs" : "payouts need"} you.`,
        `The ${RUN.date} run can be approved once they are sorted.`,
      ]
    : state.runApproved
      ? [
          `The ${RUN.date} run is approved.`,
          `It sends in ${RUN.daysLeft} days.`,
        ]
      : ["Everything is checked.", `The ${RUN.date} run is ready to approve.`];

  return (
    <MotionConfig reducedMotion="user">
      <div className="mx-auto grid max-w-[1400px] grid-cols-[minmax(0,1fr)] gap-6 p-4 sm:p-6">
        <header>
          <h1 className="text-2xl font-semibold tracking-tight text-text-primary sm:text-[32px]">
            Payouts
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            <span className="font-semibold text-text-primary">{lead}</span>{" "}
            {rest}
          </p>
        </header>

        <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <RunCard />
          <Waterfall />
        </div>

        <Issues />
        <RunTable />
      </div>
    </MotionConfig>
  );
};

export default Payouts;
