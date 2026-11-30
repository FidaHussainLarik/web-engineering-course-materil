import './App.css'
import BrokenCounter from './Components/BrokenCounter'
import MultiStepForm from './Components/MultiStepForm'
import SearchBox from './Components/SearchBox'
import SignupForm from './Components/SignupForm'
import TodoApp from './Components/TodoApp'
import WorkingCounter from './Components/WorkingCounter'

const activities = [
  ['counter-activity', 'Counter'],
  ['events-activity', 'Events & forms'],
  ['todo-homework', 'To-do app'],
  ['form-homework', 'Multi-step form'],
]

function ActivityHeading({ number, title, description }) {
  return (
    <div className="activity-heading">
      <span className="activity-number">{number}</span>
      <div>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
    </div>
  )
}

function App() {
  return (
    <main className="app-shell">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="State Lab home">
          <span className="brand-mark">S</span>
          <span>State<span className="brand-accent">Lab</span></span>
        </a>
        <span className="course-label">WEB ENGINEERING · WEEK 15</span>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> REACT FUNDAMENTALS</p>
          <h1>State &amp; Event<br />Handling</h1>
          <p className="hero-description">
            A hands-on lab in component state, controlled inputs, and the small
            interactions that make a React app feel alive.
          </p>
          <nav className="activity-nav" aria-label="Jump to an activity">
            {activities.map(([id, label]) => (
              <a href={`#${id}`} key={id}>{label}<span aria-hidden="true">↘</span></a>
            ))}
          </nav>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-core"><span>use</span><strong>State</strong></div>
          <span className="art-spark spark-one">✳</span>
          <span className="art-spark spark-two">+</span>
          <span className="art-tag tag-one">render()</span>
          <span className="art-tag tag-two">onChange</span>
        </div>
      </section>

      <section className="activity-section" id="counter-activity">
        <div className="section-intro">
          <p className="eyebrow">01 — WARM-UP &amp; CLASS ACTIVITY A</p>
          <h2>Component state vs. plain variables</h2>
          <p>See why changing a variable alone does not update the screen, then use state to trigger a render.</p>
        </div>
        <div className="demo-grid">
          <article className="activity-card">
            <ActivityHeading
              number="A1"
              title="Broken counter"
              description="A plain variable changes, but React does not re-render."
            />
            <BrokenCounter />
          </article>
          <article className="activity-card">
            <ActivityHeading
              number="A2"
              title="Working counter"
              description="State updates schedule a render. Try the updater form."
            />
            <WorkingCounter />
          </article>
        </div>
      </section>

      <section className="activity-section" id="events-activity">
        <div className="section-intro">
          <p className="eyebrow">02 — CLASS ACTIVITY B</p>
          <h2>Events &amp; controlled inputs</h2>
          <p>Keep form values in React state, validate submissions, and handle related fields together.</p>
        </div>
        <div className="demo-grid">
          <article className="activity-card">
            <ActivityHeading
              number="B1"
              title="Controlled search"
              description="The input value is controlled by component state."
            />
            <SearchBox />
          </article>
          <article className="activity-card">
            <ActivityHeading
              number="B2"
              title="Signup form"
              description="Validate each field before logging and resetting the form."
            />
            <SignupForm />
          </article>
        </div>
      </section>

      <section className="activity-section" id="todo-homework">
        <div className="section-intro">
          <p className="eyebrow">03 — HOMEWORK TASK 1</p>
          <h2>To-do application</h2>
          <p>Practice immutable array updates with spread, map, and filter, plus status filtering.</p>
        </div>
        <article className="activity-card homework-card">
          <ActivityHeading
            number="01"
            title="Your task list"
            description="Add tasks, mark them done, and switch between list views."
          />
          <TodoApp />
        </article>
      </section>

      <section className="activity-section" id="form-homework">
        <div className="section-intro">
          <p className="eyebrow">04 — HOMEWORK TASK 2</p>
          <h2>Multi-step registration</h2>
          <p>Lift form state to the parent and validate each step before moving forward.</p>
        </div>
        <article className="activity-card homework-card">
          <ActivityHeading
            number="02"
            title="Create your account"
            description="Complete each step to review and submit your details."
          />
          <MultiStepForm />
        </article>
      </section>

      <footer className="site-footer">
        <span className="brand-mark footer-mark">S</span>
        <p>State changes. The UI follows.</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  )
}

export default App
