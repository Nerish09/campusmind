import Link from "next/link";

const features = [
  {
    title: "Courses",
    description: "Add your classes and track progress in each one.",
  },
  {
    title: "Assignments",
    description: "See what is due, how urgent it is, and what is already done.",
  },
  {
    title: "Study sessions",
    description: "Plan focused time, start a session, and log it when you finish.",
  },
  {
    title: "Study assistant",
    description:
      "Ask what to work on next. It answers from your own courses, deadlines, and sessions.",
  },
];

export default function Home() {
  return (
    <main className="home">
      <nav className="home-nav">
        <strong>CampusMind</strong>
        <a href="https://github.com/Nerish09/campusmind">View code</a>
      </nav>

      <section className="home-hero">
        <div>
          <h1>Know what to work on next.</h1>
          <p className="home-lead">
            CampusMind keeps your courses, assignments, and study sessions in one
            place, then points you to the work that matters most.
          </p>
          <Link href="/dashboard" className="home-button">
            Open the dashboard
          </Link>
        </div>

        <div className="home-preview">
          <p className="card-label">TOP PRIORITY</p>
          <h2>Process Scheduling Lab</h2>
          <p>Operating Systems, due tomorrow</p>

          <dl>
            <div>
              <dt>Study time</dt>
              <dd>2.2 hours</dd>
            </div>
            <div>
              <dt>Courses</dt>
              <dd>3 active</dd>
            </div>
            <div>
              <dt>Average progress</dt>
              <dd>66%</dd>
            </div>
          </dl>

          <small>Sample data</small>
        </div>
      </section>

      <section className="home-features">
        {features.map((feature) => (
          <article key={feature.title}>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </article>
        ))}
      </section>

      <footer className="home-footer">
        Built by Nerish Lohani with Next.js, TypeScript, FastAPI, and PostgreSQL.
      </footer>
    </main>
  );
}
