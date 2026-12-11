export const NAV_LINKS = [
  { label: 'About', href: '#aboutme' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#project' },
  { label: 'Skills', href: '#skill' },
  { label: 'Contact', href: '#contact' },
];

export const SOCIAL_LINKS = {
  email: 'mailto:prajapandi153@gmail.com',
  emailText: 'prajapandi153@gmail.com',
  phone: 'tel:+919360344343',
  phoneText: '+91 9360344343',
  github: 'https://github.com/Rajapandian2003',
  linkedin: 'https://www.linkedin.com/in/rajapandian-p/',
  location: 'Virudhunagar, Tamil Nadu, India',
};

export const HERO_ROLES = [
  'DevOps Engineer',
  'AWS Cloud Practitioner',
  'CI/CD & Automation Builder',
  'Docker & Kubernetes Enthusiast',
];

export const ABOUT_CARDS = [
  {
    id: 'myself',
    title: 'DevOps Engineer',
    description:
      'Currently working at Avanexa Technologies (Coimbatore), automating AWS deployments, CI/CD pipelines, and server reliability.',
    image: '/assets/images/grid1.webp',
    alt: 'DevOps engineer profile visual',
    variant: 'myself',
  },
  {
    id: 'tech-stack',
    title: 'Cloud & DevOps Stack',
    description:
      'Hands-on with AWS (EC2, S3, IAM, VPC, ECR, Lambda, EventBridge, CloudWatch, Lightsail, Amplify), Jenkins, GitHub Actions, Docker & Kubernetes.',
    image: '/assets/images/devops-stack.webp',
    alt: 'Cloud and DevOps tools medallion stack',
    variant: 'tech',
  },
  {
    id: 'location',
    title: "I'm very flexible with work locations",
    badge: 'Remote Ready',
    description:
      'Open to collaborating seamlessly with distributed DevOps teams anywhere in the world — supporting cloud deployments, CI/CD automation, and reliable infrastructure across global workflows.',
    highlights: ['Remote Worldwide', 'Cloud Operations'],
    video: '/assets/videos/glob.mp4',
    poster: '/assets/videos/glob-poster.webp',
    variant: 'globe',
  },
  {
    id: 'education',
    title: 'Education',
    description:
      'MCA (2023–2025) — Dr. SNS Rajalakshmi College of Arts and Science, Coimbatore (CGPA: 8.3) • B.Sc Computer Science (2020–2023) — VHNSN College, Virudhunagar (CGPA: 6.5).',
    image: '/assets/images/grid4.webp',
    alt: 'Academic background visual',
    variant: 'education',
  },
];

export const EXPERIENCES = [
  {
    id: 'avanexa',
    role: 'DevOps Engineer',
    company: 'Avanexa Technologies',
    location: 'Coimbatore, Tamil Nadu',
    period: 'Jan 2026 – Present',
    badge: 'Current Role',
    highlights: [
      'Built and maintained AWS CodePipeline and GitHub Actions CI/CD pipelines automating application builds and deployments.',
      'Deployed and managed containerized applications using Docker to support cloud-hosted services.',
      'Configured and maintained AWS resources including EC2, S3, IAM, ECR, Lambda, EventBridge, CloudWatch, Lightsail, and Amplify.',
      'Wrote CRON-scheduled shell scripts for daily/weekly database backups and used AWS Lambda to shut down idle dev/test servers off-hours, lowering monthly cloud costs.',
      'Managed hosting environments, domains, and server configurations using cPanel alongside Git/GitHub version control and deployment troubleshooting.',
    ],
    tags: ['AWS', 'CodePipeline', 'GitHub Actions', 'Docker', 'Lambda', 'CRON', 'cPanel'],
  },
  {
    id: 'altitudes',
    role: 'Web Development Intern',
    company: 'Altitudes Techno Soft Solutions',
    location: 'Coimbatore, Tamil Nadu',
    period: 'May 2024',
    badge: 'Internship',
    highlights: [
      'Developed responsive web applications using HTML, CSS, JavaScript, and SQL.',
      'Followed clean coding practices and used GitHub for version control in a collaborative environment.',
      'Gained practical exposure to frontend engineering and responsive design principles.',
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'SQL', 'GitHub'],
  },
];

export const CERTIFICATIONS = [
  {
    id: 'aws-cp',
    title: 'AWS Cloud Practitioner Essentials',
    issuer: 'AWS Training & Certification',
  },
  {
    id: 'aws-devops',
    title: 'Getting Started with DevOps on AWS',
    issuer: 'AWS Training & Certification',
  },
];

export const PROJECT_CATEGORIES = ['All', 'DevOps & Cloud', 'Web & React', 'Algorithms'];

export const PROJECTS = [
  {
    id: 'jenkins-cicd',
    category: 'DevOps & Cloud',
    title: 'Jenkins CI/CD Pipeline',
    terminalBadge: 'CI/CD Pipeline',
    terminalLines: [
      '$ git push origin main',
      '-> Jenkins Declarative Pipeline triggered',
      '-> Maven build & test: PASSED',
      '-> Multi-stage Docker image built',
      '-> Tagged: app:git-sha-9f4c21a',
      '-> Deployed to container environment',
    ],
    description:
      'Configured Freestyle and Declarative Pipeline jobs in Jenkins to automate build, test, and deployment of Java (Maven) and React applications. Built multi-stage Dockerfiles to optimize image size and build performance, dynamically tagged images with Git commit SHA for traceability, and integrated GitHub webhooks for continuous integration.',
    tech: 'Jenkins, Docker, Maven, Java, React, GitHub',
    githubUrl: 'https://github.com/Rajapandian2003',
  },
  {
    id: 'docker-node',
    category: 'DevOps & Cloud',
    title: 'Dockerized Node.js Application',
    terminalBadge: 'Containerization',
    terminalLines: [
      '$ docker build -t node-app:v1.0 .',
      '-> Base image node:20-alpine pulled',
      '-> Dependencies installed cleanly',
      '$ docker run -d -p 3000:3000 node-app:v1.0',
      '-> Container healthy & serving traffic',
    ],
    description:
      'Built custom Dockerfiles and containerized a Node.js application for consistent, reproducible local and cloud deployment environments. Managed container lifecycles, port mapping, environment configuration, and image optimization.',
    tech: 'Docker, Node.js, Linux, Shell Scripting',
    githubUrl: 'https://github.com/Rajapandian2003',
  },
  {
    id: 'aws-cost-backup',
    category: 'DevOps & Cloud',
    title: 'AWS Off-Hours Cost & Backup Automation',
    terminalBadge: 'AWS Automation',
    terminalLines: [
      '$ crontab -l -> 0 2 * * * /opt/scripts/db-backup.sh',
      '-> Snapshot compressed & synced to AWS S3',
      '-> EventBridge rule: 20:00 IST triggered',
      '-> Lambda stopped 4 idle dev/test EC2 instances',
      '-> CloudWatch metric logged: Monthly cost reduced',
    ],
    description:
      'Automated daily and weekly database backups using CRON-scheduled shell scripts pushing artifacts to AWS S3, paired with EventBridge-triggered AWS Lambda functions to automatically stop idle test and development EC2 instances during off-hours.',
    tech: 'AWS Lambda, EventBridge, EC2, S3, CloudWatch, Bash, CRON',
  },
  {
    id: 'ecommerce',
    category: 'Web & React',
    title: 'Ecommerce & Wi-Fi Shopping Website',
    image: '/assets/images/wifi.webp',
    alt: 'Ecommerce and Wi-Fi Shopping Website project',
    description:
      'Built a responsive e-commerce and Wi-Fi shopping web platform featuring product plan showcases, cart and checkout flows, and cross-device compatibility.',
    tech: 'HTML, CSS, Bootstrap, JavaScript, SQL',
  },
  {
    id: 'diabetes',
    category: 'Web & React',
    title: 'Diabetes Assistance Website',
    image: '/assets/images/diabetes1.webp',
    alt: 'Diabetes Assistance Website project',
    description:
      'Developed a full-stack Diabetes Assistance web application supporting appointment booking, patient risk assessment workflows, and database-backed health records.',
    tech: 'HTML, CSS, JavaScript, PHP, SQL',
    githubUrl: 'https://github.com/Rajapandian2003/Diabetes_Assistance',
  },
  {
    id: 'netflix',
    category: 'Web & React',
    title: 'Netflix Landing Page Clone',
    liveUrl: 'https://netflix-clone-amber-three-99.vercel.app/',
    image: '/assets/images/netflix.webp',
    alt: 'Netflix Landing Page Clone project',
    description:
      'Built a responsive front-end clone of the Netflix India homepage with interactive navigation between the landing page and sign-in flow using DOM manipulation.',
    tech: 'HTML, CSS, Bootstrap, JavaScript',
    githubUrl: 'https://github.com/Rajapandian2003/Netflix_Clone',
  },
  {
    id: 'insta',
    category: 'Web & React',
    title: 'Instagram UI Clone',
    image: '/assets/images/insta.webp',
    alt: 'Instagram UI Clone React project',
    description:
      'Developed an Instagram UI clone using React that dynamically renders user profiles, posts, images, captions, likes, and comments from JSON data with reusable components.',
    tech: 'React, JavaScript, CSS',
    githubUrl: 'https://github.com/Rajapandian2003/Insta_Clone',
  },
  {
    id: 'sorting',
    category: 'Algorithms',
    title: 'Selection & Radix Sorting',
    image: '/assets/images/sort1.webp',
    alt: 'Selection and Radix Sorting Python project',
    description:
      'Implemented iterative Selection Sort and Radix Sort algorithms in Python and benchmarked execution times across varying dataset sizes to evaluate algorithmic performance.',
    tech: 'Python',
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'cloud',
    label: 'Cloud Platforms',
    items: [
      'AWS EC2',
      'AWS S3',
      'IAM',
      'VPC',
      'ECR',
      'AWS Lambda',
      'Amplify',
      'CloudWatch',
      'Lightsail',
      'EventBridge',
    ],
  },
  {
    id: 'devops',
    label: 'DevOps & CI/CD',
    items: [
      'Docker',
      'Kubernetes',
      'Jenkins',
      'GitHub Actions',
      'AWS CodePipeline',
      'Linux Administration',
      'Shell Scripting & CRON',
      'cPanel',
    ],
  },
  {
    id: 'web',
    label: 'Version Control & Web',
    items: ['Git', 'GitHub', 'HTML5', 'CSS3', 'JavaScript', 'React', 'Python', 'Java', 'SQL'],
  },
];

export const SKILL_ICONS = [
  { src: '/assets/images/skill-aws.webp', alt: 'AWS' },
  { src: '/assets/images/skill-5.webp', alt: 'Docker' },
  { src: '/assets/images/skill-7.webp', alt: 'Jenkins' },
  { src: '/assets/images/skill-git.webp', alt: 'Git' },
  { src: '/assets/images/skill-react.webp', alt: 'React' },
  { src: '/assets/images/skill-python.webp', alt: 'Python' },
  { src: '/assets/images/skill-java.webp', alt: 'Java' },
  { src: '/assets/images/skill-sql.webp', alt: 'SQL' },
  { src: '/assets/images/skill-html.webp', alt: 'HTML5' },
  { src: '/assets/images/skill-css.webp', alt: 'CSS3' },
  { src: '/assets/images/skill-js.webp', alt: 'JavaScript' },
];
