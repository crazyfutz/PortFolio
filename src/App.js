import React, { Component } from "react";
import "./App.css";

class App extends Component {
  state = { linkHover: false, liveAppHover: false };

  toggleHover = (key) => {
    this.setState((prevState) => ({ [key]: !prevState[key] }));
  };

  render() {
    return (
      <div className="pageBackground">
        <div className="container">
          <header className="header">
            <h1 className="name">Vendharasan Raja</h1>
            <p className="title">UI Frontend Developer</p>
            <p className="contact">
              Chennai, Tamil Nadu | 7397280043 |{" "}
              <a
                href="mailto:vendharasan0605@gmail.com"
                className={`link ${this.state.linkHover ? "linkHover" : ""}`}
                onMouseEnter={() => this.toggleHover("linkHover")}
                onMouseLeave={() => this.toggleHover("linkHover")}
              >
                vendharasan0605@gmail.com
              </a>
            </p>
            <p className="contact">
              <a
                href="https://www.linkedin.com/in/vendharasan-raja-6546521b9/"
                target="_blank"
                rel="noopener noreferrer"
                className="link"
              >
                LinkedIn
              </a>
            </p>
          </header>

          <section className="section">
            <h2 className="sectionTitle">Professional Summary</h2>
            <p className="paragraph">
              UI Frontend Developer with 3 years of experience building responsive,
              user-focused web applications using JavaScript ES6, HTML5, CSS3, and modern
              frontend frameworks. Skilled in React, Angular, and XML-based telecom WebUIs.
              Strong collaborator following Agile practices with expertise in Git, Gerrit,
              and JIRA for delivery.
            </p>
          </section>

          <section className="section">
            <h2 className="sectionTitle">Technical Skills</h2>
            <ul className="list">
              <li className="listItem">
                <strong>Languages & Markup:</strong> JavaScript (ES6), HTML5, CSS3, XML
              </li>
              <li className="listItem">
                <strong>Frameworks & Libraries:</strong> React, Angular, jQuery
              </li>
              <li className="listItem">
                <strong>UI:</strong> Responsive design, component-based UI, DOM manipulation
              </li>
              <li className="listItem">
                <strong>Tools & Processes:</strong> Git, Gerrit, JIRA, REST APIs, EMWEB SNMP
              </li>
              <li className="listItem">
                <strong>Other:</strong> Cross-browser testing, debugging, troubleshooting
              </li>
            </ul>
          </section>

          <section className="section">
            <h2 className="sectionTitle">Professional Experience</h2>

            <h3 className="subTitle">WIPRO TECHNOLOGIES, Chennai</h3>
            <p className="emphasizedText">Front-End JavaScript Developer, Telecom (Mar 2024 - Present)</p>
            <ul className="list">
              <li className="listItem">
                Develop and maintain WebUI applications for telecom use-cases using JavaScript and XML-based forms.
              </li>
              <li className="listItem">
                Implement UI enhancements and new features for usability and stability.
              </li>
              <li className="listItem">
                Integrate EMWEB SNMP data into dynamic XML forms for real-time network data display.
              </li>
              <li className="listItem">
                Collaborate with backend teams to consume REST APIs and ensure end-to-end functionality.
              </li>
              <li className="listItem">
                Follow code review workflows using Gerrit and manage tasks with JIRA.
              </li>
            </ul>

            <p className="emphasizedText">Front-End Angular Developer, Telecom (Jan 2022 - Oct 2023)</p>
            <ul className="list">
              <li className="listItem">
                Built Angular components for V1830 Simulation application managing virtual machines.
              </li>
              <li className="listItem">
                Designed UI/UX flows, integrated REST APIs, and implemented dynamic data binding.
              </li>
              <li className="listItem">
                Participated in Agile ceremonies and translated requirements into features.
              </li>
            </ul>
          </section>

          <section className="section">
            <h2 className="sectionTitle">Projects</h2>
            <ul className="list">
              <li className="listItem">
                <strong>
                  <a
                    href="http://ecommerce-react-project-env.eba-irsctgep.eu-north-1.elasticbeanstalk.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`link ${this.state.liveAppHover ? "linkHover" : ""}`}
                    onMouseEnter={() => this.toggleHover("liveAppHover")}
                    onMouseLeave={() => this.toggleHover("liveAppHover")}
                  >
                    Ecommerce Site (Live App)
                  </a>
                </strong>
                <p className="projectDescription">
                  Developed a React-based e-commerce web application featuring product browsing,
                  API data fetching with Axios, dynamic state management with React Hooks,
                  and seamless page transitions using React Router.
                </p>
              </li>
            </ul>
          </section>

          <section className="section">
            <h2 className="sectionTitle">Education</h2>
            <ul className="list">
              <li className="listItem">
                B.Tech Information Technology, Tagore Engineering College, Anna University (2017-2021) — 89%
              </li>
              <li className="listItem">
                Higher Secondary 12th, Ananthavalli Matric. Hr. Sec. School (2015-2017) — 75%
              </li>
            </ul>
          </section>

          <section className="section">
            <h2 className="sectionTitle">Certifications</h2>
            <ul className="list">
              <li className="listItem">
                Web Development: HTML, CSS, Bootstrap, JavaScript, ReactJS — SLA Institute and Udemy
              </li>
            </ul>
          </section>

          <section className="section">
            <h2 className="sectionTitle">Additional Strengths</h2>
            <p className="paragraph">
              Analytical problem solver with quick issue diagnosis and fixes.
              Collaborative team player focused on React and modern JavaScript frontend development.
            </p>
          </section>
        </div>
      </div>
    );
  }
}

export default App;
