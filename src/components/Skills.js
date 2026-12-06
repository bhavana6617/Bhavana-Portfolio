import colorSharp from "../assets/img/color-sharp.png";

export const Skills = () => {
  const skills = [
    {
      name: "Cisco Networking",
      image: "https://cdn.simpleicons.org/cisco/FFFFFF",
    },
    {
      name: "AWS",
      image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg",
    },
    {
      name: "Google Cloud Run",
      image: "https://cdn.simpleicons.org/googlecloud/FFFFFF",
    },
    {
      name: "Docker",
      image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
    },
    {
      name: "GitLab CI/CD",
      image: "https://cdn.simpleicons.org/gitlab/FFFFFF",
    },
    {
      name: "GitHub Actions",
      image: "https://cdn.simpleicons.org/githubactions/FFFFFF",
    },
    {
      name: "Grafana",
      image: "https://cdn.simpleicons.org/grafana/FFFFFF",
    },
    {
      name: "ServiceNow",
      image: "https://cdn.simpleicons.org/servicenow/FFFFFF",
    },
    {
      name: "Python",
      image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    },
    {
      name: "SQL / Databases",
      image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
    },
    {
      name: "n8n",
      image: "https://cdn.simpleicons.org/n8n/FFFFFF",
    },
    {
      name: "OpenAI API",
      image: "/images/openai.png",
    },
    {
      name: "FastAPI",
      image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
    },
  ];

  return (
    <section className="skill" id="skills">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="skill-bx">
              <h2>Skills</h2>
              <p>
                Tools I use to run infrastructure, automate deployments,
                and build AI-powered solutions.
              </p>

              <div className="skills-grid">
                {skills.map((skill) => (
                  <div className="item skill-item" key={skill.name}>
                    <div className="skill-logo">
                      <img src={skill.image} alt={skill.name} />
                    </div>
                    <h5>{skill.name}</h5>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <img
        className="background-image-left"
        src={colorSharp}
        alt=""
      />
    </section>
  );
};