
import { FileText, ArrowDownRight } from "lucide-react";
import profileImage from "../assets/profile.jpeg";
import { siteConfig } from "../data/site";
import { motion } from "motion/react";
import { WordReveal } from "./Reveal";

export default function Hero() {
  return (
    <section
      id="home"
      className="px-6 pb-12 pt-2 sm:pb-14 sm:pt-8 lg:pb-16 lg:pt-10"
      style={{ background: "var(--bg)" }}
    >
      <div className="mx-auto grid w-full max-w-6xl items-start gap-10 lg:grid-cols-2 lg:gap-12">
        {/* Left Content */}
        <div className="order-1 min-w-0 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-4 flex items-center gap-3"
          >
            <span
              className="h-px w-10"
              style={{ background: "var(--cyan)" }}
            />
            <span
              className="font-mono text-sm tracking-widest"
              style={{ color: "var(--cyan)" }}
            >
              SOFTWARE ENGINEER
            </span>
          </motion.div>

          <h1
            className="mb-5 text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
            style={{ color: "var(--light)" }}
          >
            <WordReveal text="Sajad Bashir Mir" delay={0.3} stagger={0.25} />
          </h1>

          <p
            className="mb-7 max-w-xl text-base leading-8 sm:text-lg"
            style={{ color: "var(--muted)" }}
          >
            <WordReveal
              text={siteConfig.heroSummary}
              delay={1.5}
              stagger={0.12}
            />
          </p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 2.5 }}
            className="flex flex-wrap items-center gap-4"
          >
            <a href="#contact" className="btn-primary">
              Get in Touch
              <ArrowDownRight size={18} />
            </a>

            <a
              href={siteConfig.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <FileText size={18} />
              View Resume
            </a>
          </motion.div>
        </div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, x: 20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="order-2 flex justify-center lg:order-2 lg:justify-end"
        >
          <div className="relative flex w-full justify-center">
            {/* Removed greenish glow */}
            <div
              className="absolute -inset-4 rounded-3xl opacity-0 blur-2xl"
              style={{ background: "var(--bg)" }}
            />

            <img
              src={profileImage}
              alt="Sajad Bashir Mir"
              className="relative h-[26rem] w-full max-w-[22rem] rounded-3xl object-contain sm:h-[26rem] sm:max-w-[22rem] lg:h-[26rem] lg:max-w-[25rem]"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
