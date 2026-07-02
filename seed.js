// Populates the database with example data so the site isn't empty
// on first run. Run with: npm run seed
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Project = require('./models/Project');
const Skill = require('./models/Skill');

const projects = [
  {
    title: 'Image Forgery Detection using MD5',
    summary: 'Web-based image integrity verification using MD5 hashing.',
    description:
      'Built a web-based image forgery detection system that verifies image integrity using MD5 hashing for generation and comparison. Implemented the backend logic in Python/Flask alongside a user-friendly file upload interface for real-time verification, applying core digital forensics and data integrity principles to a practical, real-world use case.',
    techStack: ['Python', 'Flask', 'MD5', 'Digital Forensics'],
    role: 'Backend Developer',
    status: 'shipped',
    liveUrl: '',
    repoUrl: '',
    featured: true,
    order: 1,
  },
  {
    title: 'IoT-Based Night Surveillance Robot',
    summary: 'Autonomous patrol robot with night vision and motion-triggered alerts.',
    description:
      'Designed and built an autonomous surveillance robot combining a night-vision camera, PIR motion sensor, and ultrasonic obstacle detection. Enabled real-time Wi-Fi communication for remote monitoring, autonomous patrolling, and motion-triggered alerts, improving low-light security coverage through integrated sensor fusion and obstacle-aware navigation.',
    techStack: ['ESP8266', 'PIR Sensor', 'Ultrasonic Sensor', 'IoT'],
    role: 'Hardware & Firmware Developer',
    status: 'shipped',
    liveUrl: '',
    repoUrl: '',
    featured: true,
    order: 2,
  },
  {
    title: 'AI-Based Smart Traffic Monitoring & Automatic Challan System',
    summary: 'Real-time traffic violation detection with automated e-challan and accident alerts.',
    description:
      'Developed a computer vision system to detect vehicles, helmet usage, and traffic violations in real time using YOLO and OpenCV. Automated e-challan generation for detected violations to streamline enforcement, and integrated an accident detection and instant alert mechanism to notify authorities and reduce emergency response time.',
    techStack: ['Python', 'YOLO', 'OpenCV', 'Computer Vision'],
    role: 'AI/Computer Vision Developer',
    status: 'shipped',
    liveUrl: '',
    repoUrl: '',
    featured: true,
    order: 3,
  },
  {
    title: 'Smart Attendance System',
    summary: 'Real-time facial recognition for automated attendance tracking.',
    description:
      'Built a real-time facial recognition system for automated student attendance verification. Developed live camera-based detection with an admin dashboard for attendance records management, reducing manual attendance overhead through automated, camera-driven verification.',
    techStack: ['Java', 'OpenCV', 'Facial Recognition'],
    role: 'Developer',
    status: 'shipped',
    liveUrl: '',
    repoUrl: '',
    featured: false,
    order: 4,
  },
];

const skills = [
  { name: 'JavaScript', category: 'frontend', level: 5, order: 1 },
  { name: 'React', category: 'frontend', level: 4, order: 2 },
  { name: 'HTML/CSS', category: 'frontend', level: 5, order: 3 },
  { name: 'Node.js', category: 'backend', level: 4, order: 1 },
  { name: 'Express', category: 'backend', level: 4, order: 2 },
  { name: 'MongoDB', category: 'database', level: 4, order: 1 },
  { name: 'PostgreSQL', category: 'database', level: 3, order: 2 },
  { name: 'Git', category: 'tools', level: 5, order: 1 },
  { name: 'Docker', category: 'devops', level: 3, order: 1 },
];

async function run() {
  await connectDB();
  await Project.deleteMany({});
  await Skill.deleteMany({});
  await Project.insertMany(projects);
  await Skill.insertMany(skills);
  console.log('Seed data inserted.');
  await mongoose.connection.close();
  process.exit(0);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
