import { Link } from "react-router-dom";   
import Footer from "./Footer";             

function Layout({ children }) {
  return (
    <>
      <nav>
        <h2>Student Management System</h2>

        <Link to="/">Home</Link> |{" "}
        <Link to="/add">Add Student</Link>
      </nav>

      <main>
        {children}
      </main>

      <Footer />
    </>
  );
}

export default Layout;
