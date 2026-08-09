import CourseCard from "./components/CourseCard";
import "./App.css";

function App() {
  return (
    <div className="app">

      <header>
        <h1>LMS Course Cards</h1>
        <p>Learn new skills with our courses</p>
      </header>

      <main className="course-list">

        <CourseCard
          title="React JS"
          trainer="John"
          duration="3 Months"
          fees="15000"
        />

        <CourseCard
          title="JavaScript"
          trainer="David"
          duration="2 Months"
          fees="10000"
        />

        <CourseCard
          title="Python"
          trainer="Sarah"
          duration="4 Months"
          fees="18000"
        />

        <CourseCard
          title="UI/UX Design"
          trainer="Michael"
          duration="2 Months"
          fees="12000"
        />

      </main>

      <footer>
        <p>© 2026 LMS Course Platform</p>
      </footer>

    </div>
  );
}

export default App;