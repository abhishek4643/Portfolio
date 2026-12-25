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
          <motion.div variants={slideLeft} className="flex flex-col gap-6 text-white/60 text-sm md:text-base leading-relaxed text-justify">
            <p>
              I&apos;m a <strong className="text-white font-medium">Software Engineer at CSI Global</strong>, working with <strong className="text-white font-medium">HSBC</strong> in Hyderabad to build reliable software that keeps banking running smoothly.
            </p>
            <p>
              Previously, I worked as an <strong className="text-white font-medium">SDE Intern at Ekthaa</strong>, developing the EBC website end-to-end across frontend, backend, admin panel, and community engagement features.
            </p>
            <p>
              My core focus spans <strong className="text-white font-medium">AI, Computer Vision, and full-stack development</strong> — from healthcare platforms with medical image analysis to real-time emotion detection and cloud-native web apps.
            </p>
            <p>
              Beyond work, I&apos;ve secured <strong className="text-white font-medium">3+ national hackathon wins</strong> (with recognition from ISRO and Microsoft), ranked in the <strong className="text-white font-medium">97.03 percentile</strong> in Young Turks 2025, and published research in <strong className="text-white font-medium">IJERST</strong> on cloud security and adaptive encryption.
            </p>
          </motion.div>

          <motion.div variants={slideRight} className="lg:pl-16 xl:pl-20 flex flex-col gap-10">
            <div>
              <h3 className="text-xl font-bold mb-6 text-white tracking-wider">Education</h3>
              <div className="flex flex-col gap-2 text-sm md:text-base leading-relaxed text-white/60">
                <p className="text-white font-medium">Guru Nanak Institutions Technical Campus</p>
                <p>Bachelor of Technology in Computer Science &amp; Engineering</p>
                <p className="text-[#00FF87] mt-1 font-semibold">CGPA: 7.72</p>
                <p>Sep 2026</p>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4 text-white tracking-wider">Currently</h3>
              <div className="flex flex-col gap-1.5 text-sm md:text-base leading-relaxed text-white/60">
                <p className="text-white font-medium">Software Engineer &middot; CSI GLOBAL LTD</p>
                <p>Working with HSBC &middot; Hyderabad (Hybrid)</p>
                <p className="text-[#00FF87] font-mono text-xs mt-1">Dec 2026 &ndash; Present</p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
