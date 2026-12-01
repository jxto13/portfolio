export const siteConfig = {
  name: "Joaquim Oliveira",
  title: "Junior Software Engineer",
  location: "Portugal",
  description: "Portfolio website of Joaquim Oliveira",
  accentColor: "#1d4ed8",
  social: {
    email: "joaquim.tiago1999@gmail.com",
    linkedin: "https://www.linkedin.com/in/joaquim-oliveira-754a0f/",
    github: "https://github.com/jxto13",
    // No Twitter/X in the CV; `twitter` intentionally omitted.
  },
  aboutMe:
    "Systems-minded Software Engineer with a Master's degree in Network and Information Systems Engineering. Experienced in developing production web applications, administering Linux infrastructure, automating deployments, and troubleshooting distributed systems. Strong background in networking, containerization, cloud environments, and backend development, with practical experience using Rust, TypeScript, Docker, PostgreSQL, and GCP. Languages: Portuguese, English, Spanish.",
  skills: [
    "Rust",
    "TypeScript",
    "JavaScript",
    "Java",
    "C",
    "C++",
    "SQL",
    "React",
    "Next.js",
    "Node.js",
    "Android",
    "PostgreSQL",
    "Linux",
    "Docker",
    "Ansible",
    "Proxmox",
    "Ceph",
    "GCP",
    "CI/CD",
    "TCP/IP",
    "UDP",
    "P2P Networking",
    "Firewalls",
    "TLS",
    "PKI",
    "Cryptography",
    "LDAP",
    "System Administration",
    "Virtualization",
    "Deployment Automation",
    "Monitoring",
    "Troubleshooting",
  ],
  projects: [
    {
      name: "Secure Streaming with Fog Offloading",
      description:
        "Developed a secure live-streaming system using peer-to-peer communication and fog offloading over Wi-Fi Aware. Implemented Reed-Solomon Forward Error Correction and reinforcement-learning-based redundancy adaptation to improve streaming reliability. Designed secure device identities using certificates and cryptographic mechanisms, including forward secrecy. Implemented multicast, unicast, and peer-to-peer communication strategies. Master's Thesis Publication.",
      // Links to the Master's Thesis Publication (University of Porto open repository).
      link: "https://repositorio-aberto.up.pt/bitstream/10216/173561/2/765795.pdf",
      skills: ["Rust", "Android", "Docker", "Networking", "Cryptography"],
    },
    {
      name: "Homelab and Infrastructure Environment",
      description:
        "Built and maintained a virtualized homelab environment using Proxmox and Linux-based services. Configured network segmentation, firewall rules, and routing using OPNsense and Cisco networking equipment. Deployed and maintained Docker services and self-hosted applications using Coolify. Configured Samba Active Directory and LDAPS for centralized authentication and directory services.",
      // No project URL in the CV; set `link` to a repo URL to make this card clickable.
      link: "",
      skills: ["Linux", "Proxmox", "Docker", "OPNsense", "Samba AD"],
    },
  ],
  experience: [
    {
      company: "CAB Madeira",
      title: "Junior Software Engineer",
      dateRange: "Nov. 2025 – Nov. 2026",
      bullets: [
        "Developed and maintained production web applications using Next.js, TypeScript, and PostgreSQL.",
        "Administered Linux VPS infrastructure, managing deployments, services, and application environments.",
        "Implemented Docker-based deployment workflows and CI/CD automation.",
        "Configured and maintained TLS, firewalls, access controls, authentication, and Linux networking to secure production infrastructure.",
        "Built automated survey processing and reporting workflows, integrating LimeSurvey, PDF generation, and file management services.",
        "Monitored production services, investigated technical issues, and implemented solutions to improve reliability.",
      ],
    },
    {
      company: "University of Porto",
      title: "Teaching Assistant – Mobile Device Programming",
      dateRange: "Sep. 2022 – Jan. 2023",
      bullets: [
        "Assisted students with Android application development, debugging, and software architecture.",
        "Supported the development of a Netflix-style Android application backed by a GCP-hosted service using Nginx.",
      ],
    },
    {
      company: "University of Porto",
      title: "Teaching Assistant – System Administration",
      dateRange: "Sep. 2022 – Jan. 2023",
      bullets: [
        "Assisted students with Linux system administration, networking, and infrastructure automation.",
        "Configured a Ceph storage cluster on GCP and implemented Ansible automation for configuration management, monitoring, and health management.",
        "Supported troubleshooting of distributed infrastructure and automated recovery procedures.",
      ],
    },
    {
      company: "Porto Santo Parish Council",
      title: "IT Systems & Infrastructure Assistant",
      dateRange: "Jul. 2022 – Aug. 2022",
      bullets: [
        "Developed a Raspberry Pi-based digital kiosk and a management dashboard for content administration.",
        "Configured, deployed, and maintained the kiosk infrastructure.",
      ],
    },
    {
      company: "Porto Santo Parish Council",
      title: "IT Systems & Infrastructure Assistant",
      dateRange: "Jul. 2021 – Aug. 2021",
      bullets: [
        "Assessed existing backup and file-management processes and identified opportunities for improvement.",
      ],
    },
    {
      company: "Porto Santo Parish Council",
      title: "IT Systems & Infrastructure Assistant",
      dateRange: "Jul. 2020 – Aug. 2020",
      bullets: [
        "Performed a system security assessment and reviewed existing IT infrastructure.",
      ],
    },
    {
      company: "Betamar Torre Praia",
      title: "Summer Helpdesk Intern",
      dateRange: "Jul. 2019 – Aug. 2019",
      bullets: [
        "Assisted with the digitalization of manual workflows and supported day-to-day IT operations.",
      ],
    },
  ],
  education: [
    {
      school: "University of Porto",
      degree: "MSc in Network and Information Systems Engineering",
      dateRange: "2025",
      achievements: [],
    },
    {
      school: "University of Porto",
      degree: "BSc in Informatics and Computing Engineering",
      dateRange: "2024",
      achievements: [],
    },
  ],
};
