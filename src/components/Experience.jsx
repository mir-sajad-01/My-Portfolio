
import { Briefcase, MapPin, CalendarDays } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "./Reveal";

export default function Experience() {
  const responsibilities = [
    "Contributing to the end-to-end development of a SaaS-based transportation management platform.",
    "Developing and maintaining application dashboards with reusable components and consistent user experiences.",
    "Translating business requirements into structured application features, workflows, and UI/UX designs.",
    "Collaborating across frontend and backend development, contributing to access management, database design, and API development.",
  ];

  const technologies = [
    "React.js",
    "Next.js",
    "Node.js",
    "NestJS",
    "PostgreSQL",
    "Prisma",
  ];

  return (
    <section
      id="experience"
      className="px-6 py-16 sm:py-20"
      style={{ background: "var(--bg)" }}
    >
      <div className="mx-auto w-full max-w-6xl">

        {/* Section Heading */}
        <Reveal direction="top">
          <div className="mb-12">
            <p
              className="mb-3 font-mono text-sm tracking-widest"
              style={{ color: "var(--cyan)" }}
            >
              PROFESSIONAL JOURNEY
            </p>

            <h2
              className="text-3xl font-bold sm:text-4xl"
              style={{ color: "var(--light)" }}
            >
              Work Experience
            </h2>

            <p
              className="mt-4 max-w-2xl leading-8"
              style={{ color: "var(--muted)" }}
            >
              My professional journey, where I apply my technical
              knowledge to build real-world software solutions.
            </p>
          </div>
        </Reveal>

        {/* Experience Card */}
        <Stagger className="space-y-6">
          <StaggerItem direction="bottom">
            <div
              className="rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 sm:p-8"
              style={{
                background: "var(--surface)",
                borderColor: "var(--border)",
              }}
            >
              {/* Company and Position */}
              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
                <div className="flex items-start gap-4">
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
                    style={{
                      background: "var(--bg)",
                      color: "var(--cyan)",
                    }}
                  >
                    <Briefcase size={23} />
                  </div>

                  <div>
                    <h3
                      className="text-xl font-bold sm:text-2xl"
                      style={{ color: "var(--light)" }}
                    >
                      Bramhi Technologies
                    </h3>

                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <span
                        className="font-medium"
                        style={{ color: "var(--cyan)" }}
                      >
                        Software Development Intern
                      </span>

                      <span
                        className="rounded-full px-2.5 py-1 text-xs font-medium"
                        style={{
                          background: "var(--bg)",
                          color: "var(--muted)",
                        }}
                      >
                        Internship
                      </span>
                    </div>

                    <div
                      className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm"
                      style={{ color: "var(--muted)" }}
                    >
                      <span className="flex items-center gap-1.5">
                        <MapPin size={15} />
                        Jammu, India
                      </span>

                      <span className="flex items-center gap-1.5">
                        <CalendarDays size={15} />
                        Sep 2026 – Present
                      </span>
                    </div>
                  </div>
                </div>

                <span
                  className="w-fit rounded-full px-3 py-1.5 text-xs font-medium"
                  style={{
                    background: "var(--bg)",
                    color: "var(--cyan)",
                  }}
                >
                  Current Position
                </span>
              </div>

              {/* Responsibilities */}
              <div className="mt-8">
                <h4
                  className="mb-4 text-sm font-semibold"
                  style={{ color: "var(--light)" }}
                >
                  Key Responsibilities
                </h4>

                <ul className="space-y-3">
                  {responsibilities.map((item, index) => (
                    <li
                      key={index}
                      className="flex gap-3 text-sm leading-7"
                      style={{ color: "var(--muted)" }}
                    >
                      <span
                        className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ background: "var(--cyan)" }}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div className="mt-8">
                <h4
                  className="mb-4 text-sm font-semibold"
                  style={{ color: "var(--light)" }}
                >
                  Technologies & Tools
                </h4>

                <div className="flex flex-wrap gap-2">
                  {technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-lg px-3 py-1.5 text-xs font-medium"
                      style={{
                        background: "var(--bg)",
                        color: "var(--cyan)",
                        border: "1px solid var(--border)",
                      }}
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  );
}
