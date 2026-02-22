// "use client";

// import React from "react";
// import { motion } from "framer-motion";
// import {
//   Github,
//   Mail,
//   Trophy,
//   Code2,
//   Briefcase,
//   GraduationCap,
//   Cpu,
//   Sparkles,
//   BrainCircuit,
//   Rocket,
// } from "lucide-react";

// import {
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer,
// } from "recharts";

// /* ================= DATA ================= */

// const growthData = [
//   { month: "Jan", solved: 120 },
//   { month: "Mar", solved: 260 },
//   { month: "May", solved: 430 },
//   { month: "Jul", solved: 620 },
//   { month: "Sep", solved: 800 },
// ];

// const PROJECTS = [
//   {
//     title: "AI-Powered Automated Answer Evaluation System",
//     tech: "Next.js • Node.js • OpenAI GPT-4 • REST APIs",
//     desc: [
//       "Built a full-stack AI grading platform for descriptive answers using semantic analysis.",
//       "Implemented rubric-based scoring with structured JSON outputs for consistent evaluation.",
//       "Designed scalable REST APIs supporting multi-question assessments and future OCR integration.",
//     ],
//   },
//   {
//     title: "QualiPress — ML Quality Prediction API",
//     tech: "Python • Flask • scikit-learn • AWS EC2",
//     desc: [
//       "Optimized ML preprocessing pipeline reducing runtime by ~40%.",
//       "Deployed lightweight Flask API on AWS EC2 for real-time predictions.",
//       "Focused on low-latency inference and clean model serving architecture.",
//     ],
//   },
//   {
//     title: "CFrenzy — Codeforces Practice Bot",
//     tech: "Python • SQLite • APScheduler • Telegram Bot API",
//     desc: [
//       "Automated daily Codeforces problem recommendations via Telegram.",
//       "Implemented scheduled task automation to improve practice consistency.",
//       "Integrated external REST APIs and persistent user data storage.",
//     ],
//   },
// ];

// const container = {
//   hidden: { opacity: 0, y: 20 },
//   show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
// };

// const Section = ({ id, title, icon: Icon, subtitle, children }: any) => (
//   <section id={id} className="max-w-6xl mx-auto px-4 py-12">
//     <motion.div variants={container} initial="hidden" whileInView="show">
//       <div className="flex items-center gap-2 mb-5">
//         <Icon className="w-5 h-5" />
//         <div>
//           <h2 className="text-2xl font-bold">{title}</h2>
//           <p className="text-sm text-gray-500">{subtitle}</p>
//         </div>
//       </div>

//       <div className="border rounded-2xl bg-white dark:bg-gray-900 p-6 shadow-sm">
//         {children}
//       </div>
//     </motion.div>
//   </section>
// );

// /* ================= PAGE ================= */

// export default function Portfolio() {
//   return (
//     <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-100 dark:from-black dark:via-gray-950 dark:to-black">

//       {/* HERO */}
//       <section className="max-w-6xl mx-auto px-4 py-14">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="rounded-2xl border bg-white dark:bg-gray-900 p-8"
//         >
//           <div className="grid lg:grid-cols-3 gap-8">
//             <div className="lg:col-span-2">
//               <div className="flex items-center gap-2 text-gray-500 text-sm">
//                 <Sparkles className="w-4 h-4" />
//                 FAANG STYLE PORTFOLIO
//               </div>

//               <h1 className="text-4xl font-black mt-3">
//                 Dev Vikram Singh
//               </h1>

//               <p className="mt-3 text-gray-600 dark:text-gray-300">
//                 Full-Stack Engineer • AI Systems Builder • Competitive Programmer
//               </p>

//               <div className="mt-4 text-sm text-gray-500 flex gap-4">
//                 <a href="mailto:devvikramsingh812@gmail.com">
//                   <Mail className="inline w-4 h-4 mr-1" /> Contact
//                 </a>
//                 <a href="https://github.com/devvikramsingh3">
//                   <Github className="inline w-4 h-4 mr-1" /> GitHub
//                 </a>
//               </div>
//             </div>

//             <div className="grid grid-cols-2 gap-3">
//               {[
//                 ["Problems Solved", "800+"],
//                 ["Max Rating", "1805"],
//                 ["AI Projects", "3+"],
//                 ["Hackathon Wins", "2+"],
//               ].map(([l, v]) => (
//                 <div key={l} className="border rounded-xl p-4 bg-gray-50 dark:bg-gray-950">
//                   <p className="text-2xl font-bold">{v}</p>
//                   <p className="text-xs text-gray-500">{l}</p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </motion.div>
//       </section>

//       {/* CODING DASHBOARD */}
//       <Section
//         id="coding"
//         title="Coding Analytics Dashboard"
//         icon={Code2}
//         subtitle="LeetCode performance growth"
//       >
//         <div className="h-72">
//           <ResponsiveContainer width="100%" height="100%">
//             <LineChart data={growthData}>
//               <XAxis dataKey="month" />
//               <YAxis />
//               <Tooltip />
//               <Line type="monotone" dataKey="solved" strokeWidth={3} />
//             </LineChart>
//           </ResponsiveContainer>
//         </div>
//       </Section>

//       {/* EXPERIENCE */}
//       <Section
//         id="experience"
//         title="Experience"
//         icon={Briefcase}
//         subtitle="Real-world engineering exposure"
//       >
//         <h3 className="font-semibold text-lg">Zidio Development — Intern (Remote)</h3>
//         <ul className="list-disc pl-5 mt-3 space-y-2">
//           <li>Contributing to AI-based answer evaluation system using Next.js and Node.js.</li>
//           <li>Developed rubric-based semantic grading engine using GPT-4.</li>
//           <li>Designed scalable REST APIs for automated evaluation workflows.</li>
//         </ul>
//       </Section>

//       {/* PROJECTS */}
//       <Section
//         id="projects"
//         title="Featured Projects"
//         icon={Rocket}
//         subtitle="AI + Full Stack Systems"
//       >
//         <div className="space-y-6">
//           {PROJECTS.map((p) => (
//             <motion.div
//               key={p.title}
//               whileHover={{ y: -5, scale: 1.01 }}
//               className="border rounded-xl p-5"
//             >
//               <h3 className="text-lg font-bold">{p.title}</h3>
//               <p className="text-sm text-gray-500 mt-1">{p.tech}</p>
//               <ul className="list-disc pl-5 mt-3 space-y-1">
//                 {p.desc.map((d, i) => (
//                   <li key={i}>{d}</li>
//                 ))}
//               </ul>
//             </motion.div>
//           ))}
//         </div>
//       </Section>

//       {/* ENGINEERING MINDSET */}
//       <Section
//         id="mindset"
//         title="Engineering Mindset"
//         icon={BrainCircuit}
//         subtitle="How I build systems"
//       >
//         <ul className="space-y-2">
//           <li>• API-first scalable backend design</li>
//           <li>• Clean architecture and maintainability</li>
//           <li>• AI integration into real workflows</li>
//           <li>• Performance-driven engineering</li>
//         </ul>
//       </Section>

//       {/* SKILLS */}
//       <Section
//         id="skills"
//         title="Skills"
//         icon={Cpu}
//         subtitle="Tech stack"
//       >
//         <p>React • Next.js • Node.js • Python • Flask • MongoDB • Docker • TensorFlow</p>
//       </Section>

//       {/* ACHIEVEMENTS */}
//       <Section
//         id="achievements"
//         title="Achievements"
//         icon={Trophy}
//         subtitle="Consistency & execution"
//       >
//         <ul className="list-disc pl-5">
//           <li>SIH Winner</li>
//           <li>IEC Hackathon Top 5</li>
//           <li>LeetCode 800+ problems solved (Rating 1805)</li>
//         </ul>
//       </Section>

//       {/* EDUCATION */}
//       <Section
//         id="education"
//         title="Education"
//         icon={GraduationCap}
//         subtitle="Academic background"
//       >
//         Krishna Institute Of Engineering Technology — B.Tech CSE (2023-2027)
//       </Section>

//       <footer className="text-center py-10 text-sm text-gray-500">
//         Built with Next.js • Framer Motion • Recharts
//       </footer>
//     </div>
//   );
// }

"use client";

import React from "react";
import { motion } from "framer-motion";
// import { Trophy } from "lucide-react";
import {
  Github,
  Mail,
  Phone,
  Trophy,
  Code2,
  Briefcase,
  GraduationCap,
  Cpu,
  Sparkles,
  BrainCircuit,
  Rocket,
  FileText,
} from "lucide-react";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

/* ================= DATA ================= */

const growthData = [
  { month: "Jan", solved: 120 },
  { month: "Mar", solved: 260 },
  { month: "May", solved: 430 },
  { month: "Jul", solved: 620 },
  { month: "Sep", solved: 800 },
];

const pieData = [
  { name: "Arrays", value: 300 },
  { name: "DP", value: 180 },
  { name: "Graphs", value: 120 },
  { name: "Trees", value: 200 },
];

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444"];

/* ================= HELPERS ================= */

const Section = ({ id, title, icon: Icon, subtitle, children }: any) => (
  <section id={id} className="max-w-6xl mx-auto px-4 py-12">
    <div className="mb-4 flex items-center gap-2">
      <Icon className="w-5 h-5" />
      <div>
        <h2 className="text-2xl font-bold">{title}</h2>
        <p className="text-sm text-gray-500">{subtitle}</p>
      </div>
    </div>
    <div className="border rounded-2xl bg-white dark:bg-gray-900 p-6 shadow-sm">
      {children}
    </div>
  </section>
);

/* ================= PAGE ================= */

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-100 dark:from-black dark:via-gray-950 dark:to-black">

      {/* HERO */}
      <section className="max-w-6xl mx-auto px-4 py-14">
        <motion.div
          initial={{ opacity:0, y:20 }}
          animate={{ opacity:1, y:0 }}
          className="rounded-2xl border bg-white dark:bg-gray-900 p-8"
        >
          <div className="grid lg:grid-cols-3 gap-8">

            <div className="lg:col-span-2">
              <div className="flex items-center text-sm text-gray-500 gap-2">
                <Sparkles className="w-4 h-4" />
                PROFESSIONAL ENGINEER DASHBOARD
              </div>

              <h1 className="text-4xl font-black mt-2">
                Dev Vikram Singh
              </h1>

              <p className="mt-3 text-gray-600 dark:text-gray-300">
                Full-Stack Engineer • AI Systems Builder • Competitive Programmer
              </p>

              {/* CONTACT */}
              <div className="mt-5 flex flex-wrap gap-4 text-sm">
                <a href="mailto:devvikramsingh812@gmail.com" className="flex items-center gap-1">
                  <Mail className="w-4 h-4" /> devvikramsingh812@gmail.com
                </a>

                <span className="flex items-center gap-1">
                  <Phone className="w-4 h-4" /> +91-8881854909
                </span>

                <a
                  href="https://drive.google.com/file/d/1aCeX4QvRSZDV0d3xQJrDzysBiCIqqGyM/view?usp=drivesdk"
                  className="flex items-center gap-1 text-blue-500"
                  target="_blank"
                >
                  <FileText className="w-4 h-4" /> Resume
                </a>

                <a href="https://github.com/devvikramsingh3" className="text-blue-500">
                  <Github className="inline w-4 h-4"/> GitHub
                </a>
              </div>
            </div>

            {/* METRICS */}
            <div className="grid grid-cols-2 gap-3">
              {[
                ["Problems Solved","800+"],
                ["Max Rating","1805"],
                ["AI Projects","3+"],
                ["Hackathons","2+"],
              ].map(([l,v])=>(
                <div key={l} className="border rounded-xl p-4 bg-gray-50 dark:bg-gray-950">
                  <p className="text-2xl font-bold">{v}</p>
                  <p className="text-xs text-gray-500">{l}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* EDUCATION MOVED TOP */}
      <Section
        id="education"
        title="Education"
        icon={GraduationCap}
        subtitle="Academic foundation"
      >
        <p className="font-semibold">
          Krishna Institute Of Engineering Technology — B.Tech CSE (2023–2027)
        </p>
        <p className="text-gray-500 mt-1">Current Percentage: 80%</p>
      </Section>

      {/* CODING DASHBOARD */}
      <Section
        id="coding"
        title="Coding Analytics Dashboard"
        icon={Code2}
        subtitle="LeetCode performance & problem distribution"
      >
        <div className="grid md:grid-cols-2 gap-6">

          {/* LINE GRAPH */}
          <div className="h-64">
            <h3 className="font-semibold mb-2">Growth Over Time</h3>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={growthData}>
                <XAxis dataKey="month"/>
                <YAxis/>
                <Tooltip/>
                <Line type="monotone" dataKey="solved" strokeWidth={3}/>
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* PIE CHART */}
          <div className="h-64">
            <h3 className="font-semibold mb-2">Problem Categories</h3>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} dataKey="value" outerRadius={90} label>
                  {pieData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>

        </div>
      </Section>

      {/* EXPERIENCE */}
      <Section
        id="experience"
        title="Experience"
        icon={Briefcase}
        subtitle="Industry exposure"
      >
        <ul className="list-disc pl-5 space-y-2">
          <li>AI-based answer evaluation system using Next.js & Node.js.</li>
          <li>Rubric-based grading engine using GPT-4.</li>
          <li>Scalable REST APIs for evaluation workflows.</li>
        </ul>
      </Section>

      {/* PROJECTS */}
      <Section
        id="projects"
        title="Projects"
        icon={Rocket}
        subtitle="Real systems built"
      >
        <div className="space-y-5">

          <div className="border rounded-xl p-4">
            <h3 className="font-bold">AI-Powered Automated Answer Evaluation System</h3>
            <p className="text-sm text-gray-500">Next.js • Node.js • GPT-4</p>
            <ul className="list-disc pl-5 mt-2">
              <li>Semantic grading with structured JSON outputs</li>
              <li>Rubric-based evaluation for consistency</li>
            </ul>
          </div>

          <div className="border rounded-xl p-4">
            <h3 className="font-bold">QualiPress — ML Prediction API</h3>
            <p className="text-sm text-gray-500">Python • Flask • AWS EC2</p>
            <ul className="list-disc pl-5 mt-2">
              <li>Reduced ML runtime by 40%</li>
              <li>Real-time prediction API deployment</li>
            </ul>
          </div>

          <div className="border rounded-xl p-4">
            <h3 className="font-bold">CFrenzy — Codeforces Practice Bot</h3>
            <p className="text-sm text-gray-500">Python • SQLite • APScheduler</p>
            <ul className="list-disc pl-5 mt-2">
              <li>Automated daily problem recommendations</li>
              <li>Scheduled tasks + persistent storage</li>
            </ul>
          </div>

        </div>
      </Section>
     {/* ACHIEVEMENTS */}
<Section
  id="achievements"
  title="Achievements"
  icon={Trophy}
  subtitle="Consistency, competition & performance"
>
  <div className="grid md:grid-cols-2 gap-4">

    <div className="border rounded-xl p-4 bg-gray-50 dark:bg-gray-950">
      <h3 className="font-semibold">🏆 Smart India Hackathon Winner</h3>
      <p className="text-sm text-gray-500 mt-1">
        Departmental level SIH winner for innovative problem-solving.
      </p>
    </div>

    <div className="border rounded-xl p-4 bg-gray-50 dark:bg-gray-950">
      <h3 className="font-semibold">🥇 IEC Hackathon — Top 5</h3>
      <p className="text-sm text-gray-500 mt-1">
        Secured 5th position in Artificial Intelligence domain.
      </p>
    </div>

    <div className="border rounded-xl p-4 bg-gray-50 dark:bg-gray-950">
      <h3 className="font-semibold">💻 LeetCode Consistency</h3>
      <p className="text-sm text-gray-500 mt-1">
        800+ problems solved with max rating 1805 and 100+ days consistency.
      </p>
    </div>

    <div className="border rounded-xl p-4 bg-gray-50 dark:bg-gray-950">
      <h3 className="font-semibold">🏏 Sports Achievement</h3>
      <p className="text-sm text-gray-500 mt-1">
        Bronze medal in college cricket tournament.
      </p>
    </div>

  </div>
</Section>
      {/* FOOTER */}
      <footer className="text-center py-10 text-sm text-gray-500">
        Built with Next.js • Recharts • Framer Motion
      </footer>
    </div>
  );
}