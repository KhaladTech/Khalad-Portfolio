/* =====================================================================
   content.js — ALL your portfolio content lives here.
   Edit this file only. index.html just reads it and draws the page.
   Anything marked TODO is a placeholder: replace it or delete the line.
   ===================================================================== */

const SITE = {

  /* ---------- Who you are ---------- */
  name: "Khlaad Alrayes",
  nameAr: "خلاد الريس",                      // TODO: check spelling
  role: "DFIR & SOC Analyst",
  tagline: "Cybersecurity graduate reconstructing what happened from memory, disk, logs, and network artifacts.",
  location: "Saudi Arabia",
  focus: "Digital Forensics · Incident Response · SOC",
  openToWork: true,                           // shows the green "Open to work" badge

  /* ---------- Your accounts ---------- */
  githubUser: "KhaladTech",                   // repos are pulled from here automatically
  mediumUser: "",                             // TODO: e.g. "khaladtech" (without @). Leave "" until you have one
  email: "khlaad92@gmail.com",                                  // TODO: your email
  linkedin: "https://www.linkedin.com/in/khalad-alrayes-8b0a58339/",// TODO: full LinkedIn URL
  medium: "https://medium.com/@khlaad92",
  cv: "cv.pdf",                                     // TODO: e.g. "cv.pdf" after you upload cv.pdf to the repo

  /* ---------- Numbers shown under your name (keep 3–4) ---------- */
  stats: [
    { value: "3",   label: "Professional certs" },
    { value: "1st", label: "TechHack CTF" },
    // { value: "20+", label: "Investigations" },   // TODO: uncomment when true
  ],

  /* ---------- About ---------- */
  about: [
    "I'm a cybersecurity graduate specializing in digital forensics and incident response. This portfolio documents projects I've built, hands-on labs I've completed, and investigations where I reconstructed activity from forensic artifacts and security logs.",
    "My work spans Windows forensics, memory and disk analysis, log correlation, malware analysis, mobile forensics, network analysis, threat hunting, and offensive-security labs.",
  ],
  seeking: ["SOC Analyst", "DFIR", "Incident Response", "Threat Hunting"],

  /* ---------- Experience & education (newest first) ---------- */
  timeline: [
    // TODO: replace these examples with your real entries
    { when: "2025 — Now", title: "TODO: current role or bootcamp", org: "Organization", place: "Riyadh",
      points: ["What you do / learn there"] },
    { when: "20XX — 20XX", title: "B.Sc. Cybersecurity", org: "TODO: University", place: "",
      points: ["GPA / honours / graduation project"] },
  ],

  /* ---------- Certifications ---------- */
  certs: [
    { code: "eCDFP", name: "Certified Digital Forensics Professional", issuer: "INE Security", year: "", verify: "" },
    { code: "eCTHP", name: "Certified Threat Hunting Professional",    issuer: "INE Security", year: "", verify: "" },
    { code: "eCPPT", name: "Certified Professional Penetration Tester", issuer: "INE Security", year: "", verify: "" },
    // verify: paste the issuer's verification link and a "Verify" button appears
  ],

  /* ---------- Featured projects (you write these by hand) ----------
     Your GitHub repos ALSO appear automatically below these.
     Add "repo" to link a card to GitHub, "medium" to link a write-up.  */
  featured: [
    { title: "Cyber Kill Chain Adversary Simulation", type: "Lab",
      description: "End-to-end controlled lab following the attack lifecycle — phishing and initial access through execution, defense evasion, and ransomware deployment on a designated test endpoint.",
      tags: ["Cyber Kill Chain", "Phishing", "Windows", "Defense Evasion", "Ransomware Lab"],
      repo: "", medium: "", report: "" },
  ],
  hideRepos: ["portfolio", "KhaladTech.github.io", "KhaladTech"],   // repos NOT to show automatically

  /* ---------- Skills ---------- */
  skills: [
    { group: "Digital Forensics",      items: ["Windows Registry", "MFT / USN Journal", "Memory Forensics", "Disk Forensics", "Timeline Reconstruction"] },
    { group: "SOC & Incident Response", items: ["Splunk", "Sysmon", "Windows Event Logs", "Threat Hunting", "Incident Investigation"] },
    { group: "Malware & Network",      items: ["Malware Analysis", "Cutter", "Wireshark", "Traffic Analysis", "VirusTotal Triage"] },
    { group: "Tools",                  items: ["Volatility", "FTK Imager", "Eric Zimmerman Tools", "KAPE", "Python", "PowerShell"] },
  ],

  /* ---------- Achievements ---------- */
  achievements: [
    { title: "TechHack CTF — 1st Place", year: "", description: "First place in the TechHack cybersecurity capture-the-flag competition." },
  ],
};
