
import { Container, Row, Col } from "react-bootstrap";
import { ProjectCard } from "./ProjectCard";
import colorSharp2 from "../assets/img/color-sharp2.png";
import "animate.css";
import TrackVisibility from "react-on-screen";

export const Projects = () => {
  const projects = [
    {
      title: "LexAI – AI-Powered Legal Contract Risk Analyzer",
      description:
        "AI-powered legal contract risk analyzer using RAG, LLMs, and document retrieval.",
      technologies: ["Python", "FastAPI", "RAG", "Pinecone"],
      imgUrl: "/images/lexai.png",
      githubUrl: "https://github.com/bhavanarasamsetti/legal-contract-risk-analyzer",
      
    },
    {
      title: "PayFlow Support Intelligence",
      description:
        "AI-powered customer support automation platform that classifies tickets, detects priority and sentiment, and orchestrates workflows across Google Sheets, Notion, and Slack using n8n.",
      technologies: ["React", "Node.js", "Express", "OpenAI GPT-4.1 Mini", "n8n","Docker"],
      imgUrl: "/images/payflow.png",
      githubUrl: "https://github.com/bhavanarasamsetti/payflow-support-intelligence",
     
    },
    {
      title: "Chemnitz Culture Map",
      description:
        "An interactive cultural map for exploring places in Chemnitz, with location details, opening hours, directions, and user comments.",
      technologies: ["JavaScript", "Leaflet.js", "OpenStreetMap", "Node.js", "Express.js", "MongoDB"],
      imgUrl: "/images/chemnitz-culture-map.png",
      githubUrl: "https://github.com/bhavanarasamsetti/chemnitz-culture-map",
      
    },
    {
      title: "NutriXR",
      description:
        "An interactive nutrition platform combining fruit nutrition insights, food comparison, recipe suggestions, and immersive AR experiences.",
      technologies: ["JavaScript", "React", "WebXR", "Three.js"],
      imgUrl: "/images/nutrixr.png",
      githubUrl: "https://github.com/bhavanarasamsetti/NutriXR",
     
    },
    
    


  ];

  return (
    <section className="project" id="projects">
      <Container>
        <Row>
          <Col xs={12}>
            <TrackVisibility>
              {({ isVisible }) => (
                <div
                  className={
                    isVisible
                      ? "animate__animated animate__fadeIn"
                      : ""
                  }
                >
                  <div className="project-heading">
                    <h2>Projects</h2>
                    <p>
                      A selection of projects showcasing my work in
                      intelligent applications, software engineering, and
                      data analytics.
                    </p>
                  </div>

                  <Row className="project-grid">
                    {projects.map((project) => (
                      <ProjectCard key={project.title} {...project} />
                    ))}
                  </Row>
                </div>
              )}
            </TrackVisibility>
          </Col>
        </Row>
      </Container>

      <img
        className="background-image-right"
        src={colorSharp2}
        alt=""
      />
    </section>
  );
};
