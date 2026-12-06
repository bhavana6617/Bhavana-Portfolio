
import { Container } from "react-bootstrap";
import "./Experience.css";

const experiences = [
  {
    role: "Network Administrator",
    period: "May 2022 – May 2024",
    location: "Bangalore, India",
    logo: "/images/infosys-logo.png",
    skills: ["Cisco Switching", "VLAN", "ServiceNow", "Grafana", "GitLab CI/CD", "Docker"],
     points: [
      "Administered Cisco Layer 2 switches in an enterprise network, configuring VLANs, access and trunk ports, STP and port security for segmentation, stability and security.",
      "Diagnosed switch port failures, link issues and connectivity faults across the LAN, restoring services with minimal disruption.",
      "Managed IP addressing, subnetting and MACD activities (moves, adds, changes, disposals) while keeping services running during network changes.",
      "Resolved IT incidents in ServiceNow as part of a 4-member team, maintaining 95% SLA compliance.",
      "Monitored network performance with Grafana dashboards, catching infrastructure issues early and cutting troubleshooting time by 15%.",
      "Supported Docker-based deployments by maintaining GitLab CI/CD pipelines and troubleshooting build failures.",
    ],
  },
  {
    id: 2,
    company: "Rooman Technologies",
    role: "Networking Intern",
    period: "October 2021 – February 2022",
    location: "Bangalore, India",
    logo: "/images/rooman-logo.png",
        skills: [
      "Networking",
      "CCNA Fundamentals",
      "VLAN",
      "Switches",
      "Troubleshooting",
    ],
    points: [
      <>
        Configured VLANs and switch ports, including access and trunk
        ports, in hands-on networking exercises.
      </>,
      <>
        Verified connectivity and IP settings using ping and ipconfig to
        test communication between devices.
      </>,
      <>
        Troubleshot switch connectivity and configuration issues,
        building practical skills in Layer 2 networking.
      </>,
    ],
  },
];

export const Experience = () => {
  return (
    <section className="experience" id="experience">
      <Container>
        <div className="experience-heading">
          <p className="section-subtitle">MY PROFESSIONAL JOURNEY</p>
          <h2>Work Experience</h2>
          <p className="experience-intro">
            My professional experience across networking, cloud infrastructure, and IT operations.
          </p>
        </div>

        <div className="experience-timeline">
          {experiences.map((item, index) => (
            <div
              className={`timeline-item ${
                index % 2 === 0 ? "timeline-left" : "timeline-right"
              }`}
              key={item.id}
            >
              <div className="timeline-logo">
                <img
                  src={item.logo}
                  alt={`${item.company} logo`}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                    e.currentTarget.parentElement.classList.add(
                      "logo-fallback"
                    );
                    e.currentTarget.parentElement.setAttribute(
                      "data-initial",
                      item.company === "Infosys" ? "I" : "R"
                    );
                  }}
                />
              </div>

              <article className="experience-card">
                <span className="experience-period">{item.period}</span>
                <h3>{item.role}</h3>
                <h4>{item.company}</h4>
                <p className="experience-location">{item.location}</p>

                <ul className="experience-list">
                  {item.points.map((point, pointIndex) => (
                    <li key={pointIndex}>{point}</li>
                  ))}
                </ul>

                <div className="experience-tags">
                  {item.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};
