
import { Container, Row, Col } from "react-bootstrap";

import "animate.css";
import TrackVisibility from "react-on-screen";

export const Banner = () => {
 

  return (
    <section className="banner" id="home">
      <Container>
        <Row className="align-items-center">
          <Col xs={12} md={7} xl={7}>
            <TrackVisibility>
              {({ isVisible }) => (
                <div
                  className={
                    isVisible ? "animate__animated animate__fadeIn" : ""
                  }
                >
                  <h1 className="hero-title">
                    Hi, I'm
                    <br />
                    <span>Bhavana Rasamsetti.</span>
                  </h1>

                                            <h2 className="hero-subtitle">
  Network &amp; Cloud Infrastructure
  <span> | AWS | DevOps | AI Automation</span>
</h2>

                  <p className="hero-description">
  I keep systems running and make them smarter. For 2+ years at
  Infosys, I administered enterprise Cisco networks, handled
  incidents, and supported CI/CD pipelines. Now I'm building
  cloud-deployed, AI-powered automation, while completing my M.Sc.
  in Web Engineering at TU Chemnitz. I'm open to new opportunities
  in Germany.
</p>
                 <div className="hero-specialties">
  <span>Cisco Networking</span>
  <span>Cloud &amp; DevOps</span>
  <span>RAG &amp; AI Applications</span>
  <span>Workflow Automation</span>
</div>

                 
                </div>
              )}
            </TrackVisibility>
          </Col>

          <Col xs={12} md={5} xl={5}>
            <TrackVisibility>
              {({ isVisible }) => (
                <div
                  className={`profile-image-wrapper ${
                    isVisible ? "animate__animated animate__zoomIn" : ""
                  }`}
                >
                  <div className="profile-glow">
                    <img
                      src="/images/bhavana-profile.png"
                      alt="Bhavana Rasamsetti"
                      className="profile-image"
                    />
                  </div>
                </div>
              )}
            </TrackVisibility>
          </Col>
        </Row>
      </Container>
    </section>
  );
};
