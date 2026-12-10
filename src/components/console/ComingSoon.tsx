import { Link } from "react-router-dom";
import Owl from "../fx/Owl";

const ComingSoon = ({ backTo }: { backTo: string }) => (
  <div className="flex min-h-full flex-col items-center justify-center p-6 text-center">
    <Owl size={96} />
    <h1 className="mt-5 text-xl font-semibold text-text-primary">
      This page is still being built
    </h1>
    <p className="mt-2 max-w-sm text-sm text-text-secondary">
      It's next on the list. Everything on the overview already works.
    </p>
    <Link
      to={backTo}
      className="mt-6 inline-flex h-10 items-center rounded-xl bg-primary px-4 text-sm font-semibold text-white transition hover:bg-primary-hover"
    >
      Back to overview
    </Link>
  </div>
);

export default ComingSoon;
