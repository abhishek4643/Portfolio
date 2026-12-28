"use client";
import { motion } from "framer-motion";
import { fadeUp, slideLeft, slideRight, stagger } from "@/lib/animations";

export default function About() {
  return (
    <section id="about" className="section-container relative">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
      >
        <motion.div variants={fadeUp} className="w-full flex flex-col items-center justify-center mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#00FF87] to-[#00FF87]">About me</h2>
          <div className="w-20 h-1 rounded-full" style={{ background: "linear-gradient(90deg,#00FF87,#00FF87)" }} />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div variants={slideLeft} className="flex flex-col gap-6 text-white/60 text-sm md:text-base leading-relaxed text-left">
            <p>
              I&apos;m a <strong className="text-white font-medium">Software Engineer at CSI Global</strong>, on a client engagement with a leading global bank in Hyderabad. I graduated in Computer Science and Engineering in 2026.
            </p>
            <p>
              Previously, I worked as an <strong className="text-white font-medium">SDE Intern at Ekthaa</strong>, developing the EBC website end-to-end across frontend, backend, admin panel, and community engagement features.
            </p>
            <p>
              My core focus is <strong className="text-white font-medium">applied AI, computer vision, and Python backend engineering</strong>. I have fine-tuned code-generation models, built vision-based preliminary health-screening tools, and developed full-stack applications.
            </p>
            <p>
              I led a four-member team to a <strong className="text-white font-medium">runner-up finish at MakeX 2026</strong>, won Path Master at ACUMEN, placed in the <strong className="text-white font-medium">97.03 percentile</strong> in Young Turks 2025, and published research in <strong className="text-white font-medium">IJERST</strong> on cloud security and adaptive encryption.
            </p>
          </motion.div>

          <motion.div variants={slideRight} className="lg:pl-16 xl:pl-20 flex flex-col gap-10">
            <div>
              <h3 className="text-xl font-bold mb-6 text-white tracking-wider">Education</h3>
              <div className="flex flex-col gap-2 text-sm md:text-base leading-relaxed text-white/60">
                <p className="text-white font-medium">Guru Nanak Institutions Technical Campus</p>
                <p>Bachelor of Technology in Computer Science &amp; Engineering</p>
                <p className="text-[#00FF87] mt-1 font-semibold">CGPA: 7.72</p>
                <p>2022 – 2026</p>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4 text-white tracking-wider">Currently</h3>
              <div className="flex flex-col gap-1.5 text-sm md:text-base leading-relaxed text-white/60">
                <p className="text-white font-medium">Software Engineer &middot; CSI GLOBAL LTD</p>
                <p>Global banking client engagement &middot; Hyderabad</p>
                <p className="text-[#00FF87] font-mono text-xs mt-1">Dec 2026 &ndash; Present</p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
