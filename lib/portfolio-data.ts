export const profile = {
  name: "Liyabona Tokoyi",
  title: "BSc Information Technology Student",
  tagline:
    "Final-year BSc IT student building secure and efficient tech solutions across networking, databases, and cybersecurity.",
  location: "Missionvale, 6059, Eastern Cape, South Africa",
  phone: "073 130 7554",
  email: "liyabonatokoyi@gmail.com",
  links: {
    // profile URLs"
    linkedin: "https://www.linkedin.com/in/liyabona-tokoyi-6b9b3b252/",
    github: "https://github.com/Liyabona04",
    // Paste the link to your CV/resume here (e.g. a Google Drive or PDF URL)
    cv: "https://drive.google.com/file/d/1oQoVrMXJVCVCc2z6FXFZ4-zVUgdikqzo/view?usp=sharing",
  },
}

export const summary =
  "Final-year BSc Information Technology student passionate about building secure and efficient tech solutions. Experienced in networking, database management, cybersecurity, and system analysis with coding skills in Java, C++, C#, and SQL."

export const skills: { group: string; items: string[] }[] = [
  { group: "Programming", items: ["Java", "Python", "C++", "C#", "SQL"] },
  { group: "Databases", items: ["MySQL"] },
  { group: "Networking", items: ["IP Subnetting", "VLANs", "Cisco Packet Tracer"] },
  {
    group: "Tools",
    items: [
      "Git",
      "GitHub",
      "Visual Studio",
      "VS Code",
      "NetBeans",
      "Cisco Packet Tracer",
      "Jupyter Notebook",
    ],
  },
  {
    group: "Concepts",
    items: ["Systems Analysis", "Network Administration", "OOP", "Interface Design"],
  },
]

export const education = [
  {
    school: "North-West University (NWU)",
    degree: "Bachelor of Science in Information Technology",
    period: "Expected Completion: November 2026",
  },
]

export const projects = [
  {
    name: "UNILift – Student Transportation Management System",
    role: "System Analyst",
    points: [
      "Conducted requirement analysis and documented system specifications to address student transportation challenges.",
      "Designed system models and reporting requirements for real-time taxi utilisation and demand trends.",
      "Proposed automated processes and real-time notifications to improve collaboration between students, drivers, and administrators.",
    ],
    tags: ["Systems Analysis", "Requirements", "Reporting"],
  },
  {
    name: "Corporate LAN Design and Implementation – Cisco Packet Tracer",
    role: "Device Configuration Specialist",
    points: [
      "Configured routers, switches, and devices to simulate a corporate LAN environment.",
      "Applied IP addressing, VLAN configuration, and routing concepts to optimise infrastructure.",
      "Validated LAN solution through connectivity testing and troubleshooting, ensuring reliable communication.",
    ],
    tags: ["Networking", "VLANs", "Cisco Packet Tracer"],
  },
]

export const experience = [
  {
    role: "Administrative Support",
    org: "",
    period: "",
    points: [
      "Performed data entry and ensured records were accurate.",
      "Maintained organised digital and paper filing systems for learner records.",
      "Assisted with basic printer and computer setup and resolving issues.",
    ],
  },
]

export const certifications = [
  {
    name: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    description:
      "Covered cybersecurity fundamentals, threat awareness, online safety, and protection strategies.",
  },
]

export const achievements = [
  {
    title: "4th Place – 2024 Winter Ideathon",
    points: [
      "Participated in a competitive ideation challenge focused on innovative solutions to real-world problems.",
      "Collaborated with a team to analyse challenges, develop solution concepts, and present ideas to evaluators.",
      "Demonstrated creativity, teamwork, and problem-solving skills.",
    ],
  },
  {
    title: "Academic Engagements",
    points: [
      "Active participant in NWU IT student forums and collaborative study groups.",
      "Regularly contribute to peer learning by simplifying complex IT concepts into practical examples.",
    ],
  },
]

export const references = [
  {
    name: "Nobasela Komani",
    phone: "071 834 1751",
  },
]
