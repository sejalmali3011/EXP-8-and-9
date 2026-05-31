import { Link, Outlet } from "react-router-dom";

function Departments() {
  return (
    <div>
      <h1>Departments Page</h1>

      <nav>
        <Link to="faculty">Faculty</Link> |{" "}
        <Link to="syllabus">Syllabus</Link>
      </nav>

      <Outlet />
    </div>
  );
}

export default Departments;