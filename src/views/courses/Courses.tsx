import { Navigate } from "react-router-dom";

// The catalogue lives on the Lessons page, so /courses jumps straight to it.
const Courses = () => <Navigate to="/lesson#explore" replace />;

export default Courses;
