import { useState, useEffect } from "react";
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload, FaGlobe, FaRobot } from "react-icons/fa";
import { RiNewspaperLine, RiApps2AiLine, RiBrainLine } from "react-icons/ri";
import { FaGolang, FaAws, FaPython, FaDocker } from "react-icons/fa6";
import { IoLogoReact } from "react-icons/io5";
import { BiLogoPostgresql } from "react-icons/bi";
import {
  SiKubernetes,
  SiHelm,
  SiTerraform,
  SiPrometheus,
  SiRedis,
  SiGithubactions,
  SiGithubcopilot,
  SiAnthropic,
  SiModelcontextprotocol,
  SiNodedotjs,
} from "react-icons/si";
import { motion } from "framer-motion";
import Typewriter from "typewriter-effect";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";

const RESUME_PDF = "/vivek_sharma_resume.pdf";

function AnimatedBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none" aria-hidden="true">
      <div className="absolute inset-0 grid-background opacity-40"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-carbon via-transparent to-carbon"></div>
    </div>
  );
}

function TerminalHero() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="bg-zinc-950 bg-opacity-80 backdrop-blur-md border border-zinc-800 rounded-lg overflow-hidden mb-12 hover:border-electric/30 transition-all duration-300"
    >
      <div className="flex items-center gap-2 px-4 py-3 bg-surface border-b border-zinc-800">
        <span className="w-3 h-3 rounded-full bg-red-500" aria-hidden="true"></span>
        <span className="w-3 h-3 rounded-full bg-yellow-500" aria-hidden="true"></span>
        <span className="w-3 h-3 rounded-full bg-green-500" aria-hidden="true"></span>
        <span className="ml-3 text-sm text-zinc-500 font-mono">vivek@platform ~ /portfolio</span>
      </div>

      <div className="p-6 font-mono text-sm space-y-4">
        <div>
          <div className="text-electric mb-2">$ whoami</div>
          <p className="text-zinc-400">
            Vivek Sharma — <span className="text-white">Software Engineer II @ Progress Software</span>
            {" "}· Go and platform engineer
          </p>
        </div>

        <div>
          <div className="text-electric mb-2">$ cat focus.txt</div>
          <p className="text-zinc-400">
            Production Kubernetes (EKS) · Go platform services · CI/CD · Observability
          </p>
        </div>

        <div className="flex items-center">
          <span className="text-electric mr-2">$</span>
          <div className="text-zinc-300">
            <Typewriter
              options={{
                strings: [
                  "kubectl get deploy -n platform",
                  "helm upgrade --install iam ./charts/iam",
                  "terraform apply -auto-approve",
                  "go test ./... -race",
                  "gh workflow run e2e.yml",
                ],
                autoStart: true,
                loop: true,
                delay: 50,
                deleteSpeed: 30,
              }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function ProjectCard({ project, index }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      itemScope
      itemType="https://schema.org/SoftwareSourceCode"
      className={`bg-zinc-900/50 backdrop-blur-sm border rounded-lg overflow-hidden transition-all duration-300 ${
        isHovered ? "border-electric glow-electric transform scale-[1.02]" : "border-zinc-800"
      }`}
    >
      <div className="px-5 py-3 border-b border-zinc-800 bg-surface">
        <div className="text-xs text-zinc-500 font-mono mb-1">projects / {project.slug}</div>
        <h3 itemProp="name" className="text-xl font-semibold text-white font-mono">
          {project.name}
        </h3>
      </div>

      <div className="flex flex-wrap gap-4 px-5 py-2 bg-zinc-950/50 border-b border-zinc-800 text-xs font-mono">
        <div className="flex items-center gap-2">
          <span className="text-zinc-500">Language:</span>
          <span itemProp="programmingLanguage" className="text-electric font-semibold">
            {project.language}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-zinc-500">License:</span>
          <span className="text-zinc-400">{project.license}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-zinc-500">Status:</span>
          <span className={project.status === "Production" ? "text-emerald-500 font-semibold" : "text-yellow-500 font-semibold"}>
            ● {project.status}
          </span>
        </div>
      </div>

      <div className="px-5 py-4">
        <p itemProp="description" className="text-zinc-400 text-sm leading-relaxed mb-4">
          {project.description}
        </p>

        {project.codeSnippet && (
          <div className="mb-4">
            <div className="text-xs text-zinc-500 font-mono mb-2">// Preview</div>
            <div className="rounded overflow-hidden border border-zinc-800">
              <SyntaxHighlighter
                language="go"
                style={vscDarkPlus}
                customStyle={{
                  margin: 0,
                  padding: "12px",
                  fontSize: "11px",
                  background: "#0B0D10",
                }}
              >
                {project.codeSnippet}
              </SyntaxHighlighter>
            </div>
          </div>
        )}

        <div className="space-y-2">
          {project.website && (
            <a
              href={project.website}
              itemProp="url"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full px-4 py-2.5 bg-electric text-carbon hover:bg-emerald-400 border border-electric text-sm font-mono font-semibold rounded transition-all flex items-center justify-center gap-2"
            >
              <FaGlobe />
              Visit Website
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              itemProp="codeRepository"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full px-4 py-2.5 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 hover:border-electric text-white text-sm font-mono rounded transition-all flex items-center justify-center gap-2"
            >
              <FaGithub />
              View Repository
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

function SystemStatusBar() {
  const [uptime, setUptime] = useState("99.9%");

  useEffect(() => {
    const interval = setInterval(() => {
      const decimals = ["9", "8", "7"];
      const random = decimals[Math.floor(Math.random() * decimals.length)];
      setUptime(`99.${random}%`);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="scanline bg-carbon border-t border-zinc-800 py-3 px-4 md:px-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-3 md:gap-0 text-xs font-mono text-electric">
        <div className="flex flex-wrap items-center gap-3 md:gap-6 justify-center md:justify-start">
          <span>
            SYSTEM: <span className="text-emerald-500 font-semibold">STABLE</span>
          </span>
          <span>
            UPTIME: <span className="text-white font-semibold">{uptime}</span>
          </span>
          <span className="hidden sm:inline">
            LOCATION: <span className="text-white">BENGALURU, IN</span>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-emerald-500 rounded-full" aria-hidden="true"></span>
          <span className="font-semibold">ONLINE</span>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const sendEmail = () => {
    const recipient = "sharmavivek1709@gmail.com";
    const subject = encodeURIComponent("Hello from your portfolio");
    const body = encodeURIComponent(
      "Hey Vivek — I found your portfolio and wanted to connect."
    );
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
  };

  const skills = [
    { icon: <FaGolang />, name: "Go", color: "text-blue-400" },
    { icon: <FaPython />, name: "Python", color: "text-green-400" },
    { icon: <SiNodedotjs />, name: "Node.js", color: "text-green-500" },
    { icon: <SiKubernetes />, name: "Kubernetes", color: "text-blue-400" },
    { icon: <FaAws />, name: "AWS / EKS", color: "text-yellow-400" },
    { icon: <FaDocker />, name: "Docker", color: "text-blue-400" },
    { icon: <SiHelm />, name: "Helm", color: "text-blue-400" },
    { icon: <SiTerraform />, name: "Terraform", color: "text-violet-400" },
    { icon: <SiGithubactions />, name: "GitHub Actions", color: "text-zinc-300" },
    { icon: <SiPrometheus />, name: "Prometheus", color: "text-orange-400" },
    { icon: <BiLogoPostgresql />, name: "PostgreSQL", color: "text-blue-400" },
    { icon: <SiRedis />, name: "Redis", color: "text-red-400" },
    { icon: <IoLogoReact />, name: "React", color: "text-blue-400" },
    { icon: <RiBrainLine />, name: "LLMs", color: "text-violet-400" },
    { icon: <RiApps2AiLine />, name: "RAG", color: "text-emerald-400" },
    { icon: <SiModelcontextprotocol />, name: "MCP", color: "text-zinc-300" },
    { icon: <SiGithubcopilot />, name: "GitHub Copilot", color: "text-blue-300" },
    { icon: <SiAnthropic />, name: "Claude", color: "text-orange-300" },
    { icon: <FaRobot />, name: "Multi-agent AI", color: "text-electric" },
  ];

  const experience = {
    company: "Progress Software",
    product: "Chef",
    title: "Software Engineer II",
    location: "Bengaluru, India",
    dates: "Apr 2022 – Present",
    bullets: [
      "Operate production workloads on AWS Kubernetes (EKS): images to ECR, Helm releases, Terraform, and GitHub Actions that cut E2E testing from 3–4 days to 2–3 hours.",
      "Own production Go services for platform IAM and licensing (JWT, SSO, RBAC) adopted by 10+ teams — design through deploy on the shared cluster.",
      "Scaled event-driven workers on Kubernetes with RabbitMQ and KEDA (retries, dead-letter handling), raising job throughput 30%; debug misbehaving jobs in production.",
      "Improved observability with Prometheus metrics, structured logging, and a log-streaming service for faster incident investigation across microservices.",
      "Raised the bar across four services: OpenAPI schemas, lint-and-generate CI, and conventions adopted org-wide through design review and pairing.",
      "Use Copilot, Claude, MCP, RAG, and multi-agent pipelines to generate service code and tests — reviewed before merge.",
    ],
  };

  const projects = [
    {
      name: "LayerLint",
      slug: "layerlint",
      language: "Go",
      license: "MIT",
      status: "Production",
      description:
        "Open-source Go tool with a React/TypeScript UI. Flags Dockerfile layer-cache issues in CI before they blow up pipeline build times.",
      codeSnippet: `package layerlint

func AnalyzeDockerfile(path string) (*Report, error) {
    layers := parseDockerfile(path)
    issues := detectCacheBreakers(layers)
    return &Report{Issues: issues}, nil
}`,
      github: "https://github.com/vviveksharma/layerLint",
      website: "https://layerlint.in",
    },
    {
      name: "GoForge-CLI",
      slug: "goforge-cli",
      language: "Go",
      license: "MIT",
      status: "Beta",
      description:
        "Open-source Go CLI for platform-style scaffolding: microservices, OpenAPI contracts, and Docker images with consistent defaults.",
      codeSnippet: `package main

func InitProject(name string, opts *Options) error {
    template := loadTemplate(opts.Template)
    return scaffold(name, template)
}`,
      github: "https://github.com/vviveksharma/Goforge-CLI",
    },
    {
      name: "GuardRail",
      slug: "guardrail",
      language: "Go",
      license: "Apache 2.0",
      status: "Beta",
      description:
        "Reusable Go auth module for service APIs: JWT validation and Redis-backed token revocation on the platform.",
      codeSnippet: `package guardrail

func AuthMiddleware(roles ...string) gin.HandlerFunc {
    return func(c *gin.Context) {
        claims, err := validateJWT(extractToken(c))
        if err != nil || !hasRequiredRole(claims, roles) {
            c.AbortWithStatus(403)
        }
    }
}`,
      github: "https://github.com/vviveksharma/GuardRail",
    },
  ];

  return (
    <div
      className="min-h-screen bg-carbon flex flex-col relative overflow-x-hidden"
      itemScope
      itemType="https://schema.org/Person"
    >
      <meta itemProp="name" content="Vivek Sharma" />
      <meta itemProp="jobTitle" content="Software Engineer II" />
      <link itemProp="url" href="https://vviveksharma.in" />
      <AnimatedBackground />

      <header className="border-b border-zinc-800 bg-surface/90 backdrop-blur-md sticky top-0 z-50">
        <nav aria-label="Primary" className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center gap-4">
            <div className="flex items-center gap-6">
              <a href="/" className="text-white font-mono text-lg font-semibold hover:text-electric transition-colors">
                vivek.sh
              </a>
              <a
                href="https://dev.to/vviveksharma"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex items-center gap-2 text-sm text-zinc-400 hover:text-electric transition-colors font-mono"
              >
                <RiNewspaperLine />
                <span>/blog</span>
              </a>
            </div>
            <div className="flex items-center gap-3 sm:gap-4">
              <a
                href={RESUME_PDF}
                download="Vivek_Sharma_Resume.pdf"
                className="flex items-center gap-2 px-3 py-1.5 bg-electric text-carbon hover:bg-emerald-400 text-xs sm:text-sm font-mono font-semibold rounded transition-colors"
              >
                <FaDownload />
                Resume
              </a>
              <button
                type="button"
                onClick={sendEmail}
                aria-label="Email Vivek Sharma"
                className="text-zinc-400 hover:text-electric transition-colors"
              >
                <FaEnvelope size={18} />
              </button>
              <a
                href="https://github.com/vviveksharma"
                itemProp="sameAs"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-zinc-400 hover:text-electric transition-colors"
              >
                <FaGithub size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/vivek-sharma-207776187/"
                itemProp="sameAs"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-zinc-400 hover:text-electric transition-colors"
              >
                <FaLinkedin size={18} />
              </a>
            </div>
          </div>
        </nav>
      </header>

      <main className="flex-1 max-w-6xl mx-auto px-6 py-12 w-full relative z-10">
        <TerminalHero />

        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
          aria-labelledby="about-heading"
        >
          <h1 className="sr-only">
            Vivek Sharma – Software Engineer (Go, Node.js, Python), Software Engineer II at Progress
            Software
          </h1>
          <h2 id="about-heading" className="text-sm text-electric font-mono mb-4">
            // ABOUT
          </h2>
          <div className="text-zinc-300 space-y-4 leading-relaxed">
            <p className="text-lg text-white" itemProp="description">
              Go and platform engineer. I run production software on{" "}
              <span className="text-electric font-semibold">AWS Kubernetes (EKS)</span> — services,
              workers, and the pipelines that keep them shipping.
            </p>
            <p className="text-zinc-400">
              Currently <span className="text-white font-semibold">Software Engineer II</span> at{" "}
              <span itemProp="worksFor" className="text-white font-semibold">
                Progress Software
              </span>{" "}
              (Chef), based in Bengaluru. Four years owning Go platform IAM/licensing, event-driven
              workers, and cluster delivery with Docker, Helm, Terraform, and GitHub Actions.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="text-electric font-mono text-sm">Day-to-day:</span>
              {["Go services", "EKS / Helm", "CI/CD", "Observability", "Production debugging"].map(
                (area) => (
                  <span
                    key={area}
                    className="px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full text-zinc-400 text-sm font-mono"
                  >
                    {area}
                  </span>
                )
              )}
            </div>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
          aria-labelledby="experience-heading"
        >
          <h2 id="experience-heading" className="text-sm text-electric font-mono mb-6">
            // EXPERIENCE
          </h2>
          <article className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-6">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-4">
              <div>
                <h3 className="text-xl text-white font-semibold font-mono">{experience.title}</h3>
                <p className="text-zinc-300 font-mono text-sm mt-1">
                  {experience.company}{" "}
                  <span className="text-zinc-500">({experience.product})</span>
                </p>
              </div>
              <div className="text-zinc-500 font-mono text-sm md:text-right">
                <p>{experience.dates}</p>
                <p>{experience.location}</p>
              </div>
            </div>
            <ul className="space-y-3 text-zinc-400 text-sm leading-relaxed list-disc pl-5">
              {experience.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </article>
        </motion.section>

        <section className="mb-16" aria-labelledby="projects-heading">
          <h2 id="projects-heading" className="text-sm text-electric font-mono mb-6">
            // FEATURED_PROJECTS
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
            ))}
          </div>
        </section>

        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
          aria-labelledby="skills-heading"
        >
          <h2 id="skills-heading" className="text-sm text-electric font-mono mb-6">
            // TECH_STACK
          </h2>
          <div className="flex flex-wrap gap-4">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
                whileHover={{ y: -5, scale: 1.05 }}
                className="group relative"
              >
                <div className="flex items-center gap-2 px-4 py-2.5 bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 rounded-lg hover:border-electric hover:bg-zinc-800/50 transition-all duration-300">
                  <span className={`text-2xl ${skill.color}`}>{skill.icon}</span>
                  <span className="text-sm text-zinc-400 group-hover:text-white font-mono transition-colors">
                    {skill.name}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="py-20 text-center"
          aria-labelledby="contact-heading"
        >
          <h2 id="contact-heading" className="text-sm text-electric font-mono mb-6">
            // CONTACT
          </h2>
          <p className="text-zinc-400 mb-8 text-lg">
            Open to platform, backend, and infrastructure conversations.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={RESUME_PDF}
              download="Vivek_Sharma_Resume.pdf"
              className="px-8 py-4 bg-zinc-900 text-white border border-zinc-700 hover:border-electric font-mono font-semibold rounded-lg transition-all duration-300 inline-flex items-center gap-3"
            >
              <FaDownload />
              Download resume
            </a>
            <a
              href="mailto:sharmavivek1709@gmail.com"
              itemProp="email"
              className="px-8 py-4 bg-electric text-carbon font-mono font-semibold rounded-lg hover:bg-emerald-400 transition-all duration-300 inline-flex items-center gap-3 glow-electric"
            >
              <FaEnvelope />
              sharmavivek1709@gmail.com
            </a>
          </div>
        </motion.section>
      </main>

      <SystemStatusBar />
    </div>
  );
}
