import { useEffect, useState } from 'react';
import './App.css';
import homeImage from './Component/images/home.JPG';
import ehrImage from './Component/images/ehrms.png';
import trekImage from './Component/images/trek.JPG';
import newsImage from './Component/images/newsapp.jpg';
import textImage from './Component/images/textutils3.jpg';
import agroImage from './Component/images/agrobot.jpg';

const projects=[
['Bike Rental Demand: Weather and Daily Rental Patterns','Analyzed 510 daily bike rental records using Excel and statistical analysis to investigate relationships between weather conditions, temperature and rental demand. Completed for IS 534 – Data Analytics.','',['Excel','Data Analytics','Statistical Analysis','Data Visualization'],null,'DA'],
['Database Security & Administration in Healthcare Systems','Installed and secured Oracle 19c on AWS, implemented Virtual Private Database (VPD), user roles and fine-grained access controls in a healthcare system project. The design addressed healthcare data protection requirements.','', ['Oracle 19c','AWS','VPD','Access Control'],null,'DB'],
['Enterprise Windows Server Deployment','Project Manager for a simulated enterprise deployment. Configured Active Directory, DNS/DHCP, Group Policy, virtual drives, access controls and automated backups.','',['Windows Server','AD','DNS / DHCP','GPO'],null,'IT'],
['Electronic Health Record Management System using RFID','Automated patient identification and record management using RFID, improving access to records and healthcare workflow.',ehrImage,['RFID','Healthcare','Database'],'https://github.com/Navaraj-Poudel/Electronic_Health_Record_Management_System_Using_RFID_Card.git'],
['Trek Monitoring System','A remote monitoring system capturing trekkers’ health information and displaying it on a website for improved safety.',trekImage,['IoT','Arduino UNO','NodeMCU'],'https://github.com/yogijagdish/minor-project'],
['Comprehensive News Aggregator App','A web application that gathers news and articles from multiple sources and presents them in one interface.',newsImage,['Web Development','React.js'],'https://github.com/Navaraj-Poudel/Newsapps'],
['TextUtils','A text utility for case conversion, copying, removing extra spaces, and word and character counting.',textImage,['React.js','JavaScript'],'https://github.com/Navaraj-Poudel/TextUtils'],
['Agrobot: Multi-Function Agricultural Robot','A remote-controlled prototype capable of plowing fields, sowing seeds and watering plants.',agroImage,['Robotics','Embedded Systems'],null]
];

const skills=[['IT Support',['Help Desk Support','End-User Support','Technical Troubleshooting','Hardware & Software Troubleshooting']],['System Administration',['Windows','Windows Server','Active Directory (AD)','Group Policy (GPO)','User Account Management','Access Control']],['Networking',['TCP/IP','DNS','DHCP','Network Configuration','Network Troubleshooting']],['Computer & Data Skills',['Microsoft Office','Microsoft Excel','SQL','Database Management','Power BI']],['Professional Skills',['Customer Service','Communication','Problem Solving','Documentation','Teamwork','Time Management']],['Programming & Development',['C','C++','JavaScript','Python','HTML 5','CSS3','Tailwind CSS','React.js','Material-UI','Git','GitHub','MySQL','MongoDB','Bash','Adobe Photoshop','Figma']]];

function Tags({ items }) {
  return <>{items.map(item => <span className="tag" key={item}>{item}</span>)}</>;
}

function Projects() {
  return projects.map(([name, desc, img, tech, url, mark]) => (
    <article className="project" key={name}>
      {img ? <img loading="lazy" src={img} alt={name} /> : (
        <div className="project-visual" aria-hidden="true">
          <div className="visual-grid" />
          <span>{mark}</span>
          <small>{tech[0]} · {tech[1]}</small>
        </div>
      )}
      <div className="project-text">
        <h3>{name}</h3>
        <div className="tags"><Tags items={tech} /></div>
        <p>{desc}</p>
        {url && <a className="btn secondary" target="_blank" rel="noopener noreferrer" href={url}>View source code</a>}
      </div>
    </article>
  ));
}

function Skills() {
  return skills.map(([name, items]) => (
    <div className="card" key={name}>
      <h3>{name}</h3>
      <div className="tags"><Tags items={items} /></div>
    </div>
  ));
}

function handleContact(event) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = 'Portfolio inquiry from ' + data.get('name');
  const body = data.get('message') + '\n\nFrom: ' + data.get('name') + ' (' + data.get('email') + ')';
  window.location.href = 'mailto:poudelnavaraj90@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    // Keep old direct page links useful after switching to the single-page design.
    const paths = { '/about': 'about', '/project': 'projects', '/projects': 'projects', '/contact': 'contact', '/skills': 'skills' };
    const section = paths[window.location.pathname.replace(/\/$/, '')];
    if (section) window.history.replaceState(null, '', '/#' + section);
    const hash = window.location.hash.slice(1);
    if (hash) document.getElementById(hash)?.scrollIntoView();
  }, []);
  return (
    <>
      <header><div className="nav"><a className="brand" href="#home">Navaraj <b>Poudel.</b></a><button className="menu" type="button" aria-expanded={menuOpen} aria-controls="main-navigation" aria-label="Toggle navigation" onClick={() => setMenuOpen(open => !open)}>Menu</button><nav id="main-navigation" className={menuOpen ? "open" : ""} aria-label="Main navigation" onClick={event => { if (event.target.closest("a")) setMenuOpen(false); }}><a href="#home">Home</a><a href="#about">About</a><a href="#experience">Experience</a><a href="#projects">Projects</a><a href="#skills">Skills</a><a href="#research">Research</a><a className="nav-contact" href="#contact">Contact me</a></nav></div></header>
      <main>
      <div className="hero" id="home"><div className="hero-inner"><div className="overline">IT Support · Cybersecurity · Systems & Networking</div><h1>Hi, I'm <span>Navaraj Poudel.</span></h1><p className="lead">Information Assurance graduate student with hands-on experience in IT support, network engineering, system administration and cybersecurity.</p><div className="social"><a aria-label="LinkedIn" href="https://linkedin.com/in/navaraj-poudel/" target="_blank" rel="noopener noreferrer">in</a><a aria-label="GitHub" href="https://github.com/Navaraj-Poudel?tab=repositories" target="_blank" rel="noopener noreferrer">&lt;/&gt;</a><a aria-label="Email" href="mailto:poudelnavaraj90@gmail.com">✉</a></div><div className="actions"><a className="btn" href="#projects">View my projects</a></div></div></div>
      <div className="wrap">
      <div className="stats"><div className="stat"><strong>3.95</strong><span>Master’s GPA / 4.00</span></div><div className="stat"><strong>8</strong><span>Featured projects</span></div><div className="stat"><strong>4</strong><span>Research works</span></div></div>
      <section className="content" id="about"><h2>About me</h2><div className="about-grid"><img className="portrait" alt="Navaraj Poudel" src={homeImage} /><div><div className="subhead">Technology, security and innovation.</div><p>I am pursuing a Master of Science in Information Assurance at St. Cloud State University, with a current GPA of 3.95/4.00 and an expected graduation of December 2027. I am also pursuing a Graduate Certificate in Data Analytics with a 4.00/4.00 GPA, expected December 2027. I hold a bachelor’s degree in Electronics, Communication &amp; Information Engineering from Tribhuvan University in Nepal.</p><p>My professional background includes IT help desk support, troubleshooting, network and system engineering, and Windows Server administration. I enjoy helping users solve technical problems, maintaining secure infrastructure, and applying cybersecurity knowledge to real-world challenges.</p><div className="tags"><span className="tag">IT Support</span><span className="tag">Network Security</span><span className="tag">Windows Server</span><span className="tag">Research</span></div></div></div></section>
      <section className="content" id="education"><h2>Education</h2><div className="cards"><article className="card"><div className="date">Expected graduation: Dec 2027 · GPA 3.95/4.00</div><h3>Master of Science in Information Assurance</h3><p>St. Cloud State University<br />St. Cloud, Minnesota, USA</p></article><article className="card"><div className="date">Expected graduation: Dec 2027 · GPA 4.00/4.00</div><h3>Graduate Certificate in Data Analytics</h3><p>St. Cloud State University<br />St. Cloud, Minnesota, USA</p></article><article className="card"><div className="date">Graduated: Sept 2023</div><h3>Bachelor of Engineering in Electronics, Communication &amp; Information Engineering</h3><p>Tribhuvan University, Western Region Campus<br />Pokhara, Nepal</p></article></div></section>
      <section className="content" id="experience"><h2>Professional experience</h2><div className="timeline">
      <article className="card"><div className="date">Nov 2026 – Present</div><h3>Underground Desk Attendant</h3><p>St. Cloud State University · St. Cloud, Minnesota</p><ul><li>Provide front-desk assistance to students and visitors, responding to questions and requests.</li><li>Support daily Underground operations and help maintain an organized, welcoming environment.</li></ul></article>
      <article className="card"><div className="date">Aug 2025 – July 2026</div><h3>Graduate Assistant</h3><p>St. Cloud State University · St. Cloud, Minnesota</p><ul><li>Provided IT help desk support to students by troubleshooting computer, software and technical issues.</li><li>Assisted students during lab sessions and provided step-by-step technical guidance.</li><li>Communicated effectively with students to identify problems and provide timely solutions.</li></ul></article>
      <article className="card"><div className="date">Aug 2025 – May 2026</div><h3>Building Manager and Event Staff</h3><p>St. Cloud State University · St. Cloud, Minnesota</p><ul><li>Supported daily building operations and assisted staff and visitors with their needs.</li><li>Assisted with event setup and supported the smooth operation of university events.</li><li>Responded to questions and operational requests to help maintain a welcoming environment.</li></ul></article>
      <article className="card"><div className="date">Feb 2023 – Dec 2023</div><h3>Network and System Engineer</h3><p>Wepro Technology · Kathmandu, Nepal</p><ul><li>Provided technical support and resolved computer network, device and connectivity issues.</li><li>Configured and maintained computer networks to ensure secure and reliable operations.</li><li>Conducted vulnerability assessments and recommended system security improvements.</li></ul></article>
      <article className="card"><div className="date">May 2021 – Aug 2021</div><h3>System Administrator Intern</h3><p>Wepro Technology · Kathmandu, Nepal</p><ul><li>Assisted with Windows Server administration, system updates, backups and patching processes.</li><li>Monitored system performance and resolved technical issues to ensure system reliability.</li></ul></article></div></section>
      <section className="content" id="projects"><h2>Featured projects</h2><div className="projects" id="project-list"><Projects /></div></section>
      <section className="content" id="skills"><h2>Technical skills</h2><div className="skills-grid" id="skill-list"><Skills /></div></section>
      <section className="content" id="research"><h2>Research &amp; publications</h2><div className="cards"><article className="card publication"><div className="date">Apr 2026 · Academic research</div><h3>The Myth of Privacy: A Forensic Analysis of Data Persistence in Volatile Memory</h3><p>Investigated whether sensitive browsing data remains recoverable from RAM after closing a private browsing session. Conducted a controlled forensic experiment using Magnet RAM Capture, HxD and Windows 11.</p></article><article className="card publication"><div className="date">Mar 2026 · Conference presentation</div><h3>An Automated Phishing Email Detection and Verification System Using Machine Learning</h3><p>25th Annual Security Conference · Las Vegas, Nevada</p><p>Research exploring the use of machine learning to automate phishing email detection and verification.</p></article><article className="card publication"><div className="date">16 Aug 2023</div><h3>Trek Monitoring System: Enhancing Safety and Adventure in the Outdoors using Arduino UNO and NodeMCU</h3><p>Health monitoring, GPS tracking and real-time weather updates designed to support safety and prompt assistance during trekking.</p></article><article className="card publication"><div className="date">02 Sep 2023</div><h3>Electronic Health Record Management System using RFID: Improving Efficiency and Accuracy in Healthcare</h3><p>An RFID-based system designed to enhance data accuracy, streamline patient records and improve healthcare outcomes.</p></article></div></section>
      <section className="content" id="certifications"><h2>Certifications</h2><div className="cards"><article className="card"><div className="date">TestOut Corporation · Dec 2024</div><h3>Hybrid Server Pro Core Certification</h3><p>Performance-based certification demonstrating practical Windows Server administration skills in on-premises and Microsoft Azure cloud environments.</p><div className="tags"><span className="tag">Active Directory &amp; Domain Services</span><span className="tag">File &amp; Storage Services</span><span className="tag">Virtualization</span><span className="tag">Networking Services</span></div><p>Administered by St. Cloud State University.</p></article><article className="card"><div className="date">TestOut Corporation · Dec 2024</div><h3>Ethical Hacker Pro Certification</h3><p>Performance-based certification demonstrating skills in ethical hacking, security assessment, identifying vulnerabilities, and protecting systems and devices through defensive security practices.</p><div className="tags"><span className="tag">Reconnaissance &amp; Scanning</span><span className="tag">Security Testing</span><span className="tag">Infrastructure Security</span><span className="tag">Defensive Security</span></div><p>Administered by St. Cloud State University.</p></article></div></section>
      <section className="content" id="involvements"><h2>Involvements &amp; volunteering</h2><div className="cards"><article className="card"><div className="date">Mar 2026</div><h3>Finalist · Data Analytics Competition</h3><p>Dakota State University</p></article><article className="card"><div className="date">Aug 2024</div><h3>Member · Cyber Competition Club</h3><p>St. Cloud State University</p></article><article className="card"><div className="date">Sept 2024</div><h3>Volunteer · University events</h3><p>Career Day, Food Pantry and Halloween Spooktacular · St. Cloud State University</p></article><article className="card"><div className="date">Mar 2020</div><h3>Volunteer &amp; Organizer · National Technical Festival</h3><p>Tribhuvan University</p></article></div></section><section className="content" id="contact"><h2>Get in touch</h2><p>Let's connect to discuss cybersecurity, research, projects and opportunities.</p><div className="contact-grid"><div className="contact-links"><a href="https://linkedin.com/in/navaraj-poudel/" target="_blank" rel="noopener noreferrer">LinkedIn <span>Connect</span></a><a href="https://github.com/Navaraj-Poudel?tab=repositories" target="_blank" rel="noopener noreferrer">GitHub <span>View repositories</span></a><a href="mailto:poudelnavaraj90@gmail.com">Email <span>Send a message</span></a><a href="https://instagram.com/navarajpoudel9/" target="_blank" rel="noopener noreferrer">Instagram</a><a href="https://facebook.com/nawaraj.poudel.775" target="_blank" rel="noopener noreferrer">Facebook</a><a href="https://twitter.com/navarajpoudel9" target="_blank" rel="noopener noreferrer">X / Twitter</a></div><form className="form" id="contact-form" onSubmit={handleContact}><label>Name<input name="name" required autoComplete="name" placeholder="Your name" /></label><label>Email<input name="email" required type="email" autoComplete="email" placeholder="you@example.com" /></label><label>Message<textarea name="message" required placeholder="How can I help?"></textarea></label><button type="submit" className="btn">Open email draft</button><p className="form-note">This opens your email app with your message. Nothing is sent automatically.</p></form></div></section>
      </div></main><footer><span>© Navaraj Poudel</span><a href="#home">Back to top</a></footer>
    </>
  );
}
