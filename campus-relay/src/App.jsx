import { useState } from "react";
import "./App.css";

function App() {
  const [showForm, setShowForm] = useState(false);

  const requests = [
    {
      type: "Coding",
      title: "Need a DSA practice partner",
      person: "Aarav • CSE",
    },
    {
      type: "Study",
      title: "Help with calculus before the test",
      person: "Meera • First Year",
    },
    {
      type: "Design",
      title: "Looking for feedback on my UI project",
      person: "Riya • Design",
    },
    {
      type: "Project",
      title: "Need a teammate for a weekend hackathon",
      person: "Kabir • CSE",
    },
  ];

  return (
    <div className="page">

      <header>
        <div className="logo">
          Campus<span>Relay</span>
        </div>

        <nav>
          <a href="#requests">Requests</a>
          <a href="#idea">Why?</a>
        </nav>

        <button
          className="small-button"
          onClick={() => setShowForm(true)}
        >
          Ask for help
        </button>
      </header>

      <main>
        <section className="hero">
          <div className="hero-left">
            <p className="label">STUDENTS HELPING STUDENTS</p>

            <h1>
              A little help can
              <br />
              go a <span>long way.</span>
            </h1>

            <p className="intro">
              CampusRelay makes it easy to ask fellow students for
              quick help, study support, skills, and collaboration.
            </p>

            <button
              className="main-button"
              onClick={() => setShowForm(true)}
            >
              Post a Request
            </button>
          </div>

          <div className="thought">
            <span>THE IDEA</span>
            <h3>
              Everyone knows something that could help someone else.
            </h3>
            <p>Pass it forward.</p>
          </div>
        </section>

        <section className="requests" id="requests">
          <div className="heading-row">
            <div>
              <p className="label">WHAT'S HAPPENING</p>
              <h2>Recent requests</h2>
            </div>

            <button
              className="outline-button"
              onClick={() => setShowForm(true)}
            >
              + Post request
            </button>
          </div>

          <div className="filters">
            <button className="filter active">All</button>
            <button className="filter">Study</button>
            <button className="filter">Coding</button>
            <button className="filter">Design</button>
            <button className="filter">Projects</button>
          </div>

          <div className="post-grid">
            {requests.map((request, index) => (
              <div className="post" key={index}>
                <div className="post-top">
                  <span>{request.type}</span>
                </div>

                <h3>{request.title}</h3>
                <p>{request.person}</p>

                <button className="help">
                  I can help →
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="idea" id="idea">
          <h2>
            Small acts.
            <br />
            Stronger campus.
          </h2>

          <p>
            CampusRelay connects students who need a little help with
            students willing to give it. Whether it's studying,
            coding, designing, or building something together,
            collaboration starts with simply asking.
          </p>
        </section>
      </main>

      <footer>
        <strong>CampusRelay</strong>
        <span>Students helping students.</span>
      </footer>

      {showForm && (
        <div className="modal">
          <div className="form">

            <button
              className="close"
              onClick={() => setShowForm(false)}
            >
              ×
            </button>

            <h2>Ask for help</h2>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Request posted!");
                setShowForm(false);
              }}
            >
              <input
                type="text"
                placeholder="What do you need help with?"
                required
              />

              <input
                type="text"
                placeholder="Your name"
                required
              />

              <select required defaultValue="">
                <option value="" disabled>
                  Choose a category
                </option>
                <option>Study</option>
                <option>Coding</option>
                <option>Design</option>
                <option>Project</option>
                <option>Other</option>
              </select>

              <button className="main-button" type="submit">
                Post Request
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;