import useLegacy from '../useLegacy.js';
import {Link} from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import {run} from '../useLegacy.js';
import {COUNTRIES} from '../data/countries.js';
const extraCountries = COUNTRIES.filter((c) => !['united-states', 'switzerland', 'estonia', 'ukraine'].includes(c.slug));
const assets={"title":"Contact Us | Infotive Solutions | Web Development & IT Solutions","css":["/contact-page.css","https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css","https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,200..800&display=swap","/style.css","/responsive.css","/footer-page.css"],"js":[{"src":"https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/gsap.min.js"},{"src":"https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/ScrollTrigger.min.js"},{"src":"/script.js"},{"src":"/navbar.js"}]};
export default function ContactPage(){
  useLegacy(assets);
  return (<>
{" "}
{" "}
{" "}
{" "}
{" "}
{" "}
{" "}
{" "}
{" "}
{" "}
{" "}
{" "}
{" "}
{" "}
{" "}
{" "}
{" "}
{" "}
{" "}
{" "}
{" "}
<div id="navbar-container" style={{zIndex:9999,position:"relative"}}><Navbar /></div>
{" "}
<div className={"contact-page"}>
{" "}
<span className={"contact-heading"}>
{" "}
<p className={"p-text"}>
WE TURN BOLD IDEAS INTO SUCCESSFUL PRODUCTS
</p>
{" "}
<h1 className={"contact-heading-text multi-use-heading fade-text "}>
Got an idea?
</h1>
{" "}
<h1 className={"contact-heading-text multi-use-heading fade-text"}>
Let's talk!
</h1>
{" "}
</span>
{" "}
<div className={"form-section"}>
{" "}
{" "}
<div className={"contact-left"}>
{" "}
<form id={"whatsappForm"}>
{" "}
<div className={"form-input"}>
{" "}
<div className={"form-input-inner-content"}>
{" "}
<span>
{" "}
<label htmlFor={"userName"}>
Your Name
</label>
{" "}
<br />
{" "}
<input type={"text"} id={"userName"} placeholder={"ENTER YOUR NAME"} required />
{" "}
<br />
{" "}
</span>
{" "}
<span>
{" "}
<label htmlFor={"userEmail"}>
Your Email
</label>
<br />
{" "}
<input type={"email"} id={"userEmail"} placeholder={"ENTER YOUR EMAIL"} required />
<br />
{" "}
</span>
{" "}
</div>
{" "}
<label htmlFor={"userMessage"}>
Message
</label>
<br />
{" "}
<textarea id={"userMessage"} placeholder={"Tell us about your project"} rows={"3"} required />
{" "}
</div>
{" "}
<div className={"attach-btn"}>
{" "}
<label htmlFor={"fileInput"} className={"attach-btn"}>
{" "}
<img src={"/images/clip.svg"} alt={""} />
{"  "}
<span id={"fileNameDisplay"}>
Attach file
</span>
{" "}
</label>
{" "}
<input type={"file"} id={"fileInput"} />
{" "}
</div>
{" "}
<div className={"budget-btn-cont"}>
{" "}
<p style={{"color":"white"}}>
Your budget for this project?
</p>
{" "}
<div className={"budget-btn"}>
{" "}
<span className={"budget-option"}>
up to $1k
</span>
{" "}
<span className={"budget-option"}>
$1-$2k
</span>
{" "}
<span className={"budget-option"}>
$2-$5k
</span>
{" "}
<span className={"budget-option"}>
$5-$10k
</span>
{" "}
<span className={"budget-option"}>
{">$10k"}
</span>
{" "}
</div>
{" "}
<div className={"terms-btn"}>
{" "}
<div className={"contact-btn"}>
{" "}
<button type={"submit"} className={"btn last-btn"}>
{" "}
<p>
submit
</p>
{" "}
</button>
{" "}
</div>
{" "}
<p>
{" By clicking this button you accept "}
<br />
{" "}
<Link to="/terms-of-use">
Terms of Service
</Link>
{" and "}
<Link to="/privacy-policy">
Privacy Policy
</Link>
{" "}
</p>
{" "}
</div>
{" "}
</div>
{" "}
</form>
{" "}
</div>
{" "}
<div className={"form-right-part"}>
{" "}
<div className={"project-to-discuss"}>
{" "}
<span className={"right-1st"}>
{" "}
<h1 className={"have-project"}>
Have a project to discuss?
</h1>
{" "}
<span className={"shalia-details"}>
{" "}
<img src={"/infotive/our-team/hrr.jpeg"} alt={""} className={"shalia-img"} />
{" "}
<span className={"shalia-inner-details"}>
{" "}
<h4 className={"ks-name"}>
Nisha Patel
</h4>
{" "}
<p className={"ks-role"}>
Account Executive
</p>
{" "}
<p className={"ks-id"}>
{" "}
<img src={"/pictures/copy-filled-icon.svg"} alt={""} className={"copy-icon"} />
{" "}
<a href={"mailto:infotivesolutions@gmail.com"} style={{"textDecoration":"none","color":"white"}}>
<u>
infotivesolutions@gmail.com
</u>
</a>
{" "}
</p>
{" "}
</span>
{" "}
<img src={"/pictures/social-media-logos/linkedin-alt.svg"} alt={""} />
{" "}
</span>
{" "}
</span>
{" "}
<span className={"right-2nd"}>
{" "}
<h1 className={"have-project"}>
Have a partnership in mind?
</h1>
{" "}
<span className={"polina-details"}>
{" "}
<img src={"/infotive/our-team/Avinash sir - Copy.jpeg"} alt={""} className={"polina-img"} />
{" "}
<span className={"polina-inner-details"}>
{" "}
<h4 className={"pc-name"}>
Avinash Gour
</h4>
{" "}
<p className={"pc-role"}>
{"Founder & CEO"}
</p>
{" "}
<p className={"pc-id"}>
{" "}
<img src={"/pictures/copy-filled-icon.svg"} alt={""} className={"copy-icon"} />
{" "}
<a href={"mailto:infotivesolutions@gmail.com"} style={{"textDecoration":"none","color":"white"}}>
<u>
infotivesolutions@gmail.com
</u>
</a>
{" "}
</p>
{" "}
</span>
{" "}
<img src={"/pictures/social-media-logos/linkedin-alt.svg"} alt={""} />
{" "}
</span>
{" "}
</span>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
<div className={"collaborating-across-borders"}>
{" "}
<span>
{" "}
<p className={"ww-text"}>
WORLDWIDE, WHERE YOU NEED US
</p>
{" "}
<h1 className={"collaborating-text multi-use-heading fade-text"}>
{"Collaborating across borders to deliver seamless solutions — wherever you are "}
</h1>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"map-frame"}>
{" "}
<img src={"/pictures/map1.png"} alt={""} />
{" "}
</div>
{" "}
<Link to="/locations/united-states" className={"country country-link"}>
{" "}
<span className={"country-details"}>
{" "}
<span className={"country-flag"}>
<img src={"/pictures/flags-logo/usa-flag.svg"} alt={"United States flag"} className={"flag-logo"} />
</span>
{" "}
<span className={"country-name"}>
{" "}
<p className={"country-text"}>
UNITED STATES, DOVER
</p>
{" "}
</span>
{" "}
<span className={"country-arrow"}>
Explore <i className={"bi bi-arrow-right"} />
</span>
{" "}
</span>
{" "}
</Link>
{" "}
<Link to="/locations/switzerland" className={"country country-link"}>
{" "}
<span className={"country-details"}>
{" "}
<span className={"country-flag"}>
<img src={"/pictures/flags-logo/switzerland-flag.webp"} alt={"Switzerland flag"} className={"flag-logo switzerland"} />
</span>
{" "}
<span className={"country-name"}>
{" "}
<p className={"country-text"}>
SWITZERLAND, LUGANO
</p>
{" "}
</span>
{" "}
<span className={"country-arrow"}>
Explore <i className={"bi bi-arrow-right"} />
</span>
{" "}
</span>
{" "}
</Link>
{" "}
<Link to="/locations/estonia" className={"country country-link"}>
{" "}
<span className={"country-details"}>
{" "}
<span className={"country-flag"}>
<img src={"/pictures/flags-logo/estonia-flag.webp"} alt={"Estonia flag"} className={"flag-logo estonia"} />
</span>
{" "}
<span className={"country-name"}>
{" "}
<p className={"country-text"}>
ESTONIA, TALLINN
</p>
{" "}
</span>
{" "}
<span className={"country-arrow"}>
Explore <i className={"bi bi-arrow-right"} />
</span>
{" "}
</span>
{" "}
</Link>
{" "}
<Link to="/locations/ukraine" className={"country country-link"}>
{" "}
<span className={"country-details"}>
{" "}
<span className={"country-flag"}>
<img src={"/pictures/flags-logo/ukraine-flag.svg"} alt={"Ukraine flag"} className={"flag-logo ukraine"} />
</span>
{" "}
<span className={"country-name"}>
{" "}
<p className={"country-text"}>
UKRAINE, KYIV
</p>
{" "}
</span>
{" "}
<span className={"country-arrow"}>
Explore <i className={"bi bi-arrow-right"} />
</span>
{" "}
</span>
{" "}
</Link>
{" "}
<div className={"more-markets"}>
<p className={"ww-text"}>MORE TARGET MARKETS</p>
<div className={"more-markets-grid"}>
{extraCountries.map((country) => (
<Link key={country.slug} to={country.path} className={"market-card"}>
<img src={country.flag} alt={`${country.name} flag`} className={"market-flag"} />
<div className={"market-meta"}>
<strong>{country.name}</strong>
<span>{country.city}</span>
</div>
<i className={"bi bi-arrow-right"} />
</Link>
))}
</div>
</div>
{" "}
<div className={"page6"}>
{" "}
<div className={"heading"}>
{" "}
<p className={"multi-use-p"}>
Key Industries
</p>
{" "}
<h1 className={"multi-use-heading fade-text"}>
Our areas of expertise
</h1>
{" "}
</div>
{" "}
<div className={"page6-btn"}>
{" "}
<button className={"industry-btn active"} data-target={"saas-card"}>
{" SaaS "}
</button>
{" "}
<button className={"industry-btn"} data-target={"healthcare-card"}>
{" Healthcare "}
</button>
{" "}
<button className={"industry-btn"} data-target={"edtech-card"}>
EdTech
</button>
{" "}
<button className={"industry-btn"} data-target={"fintech-card"}>
FinTech
</button>
{" "}
</div>
{" "}
<div className={"p6-wrapper"}>
{" "}
{" "}
<div className={"p6-card"} id={"saas-card"}>
{" "}
<div className={"p6-card-vid"}>
{" "}
<video className={"reveal-media"} src={"/media/saas.mp4"} autoPlay muted loop />
{" "}
</div>
{" "}
<div className={"p6-card-content"}>
{" "}
<div className={"heading"}>
{" "}
<h1 className={"multi-use-heading fade-text"}>
{" Scalable platforms for growth-focused teams "}
</h1>
{" "}
<video className={"reveal-media p6-mob-vid"} src={"/media/saas.mp4"} autoPlay muted loop />
{" "}
</div>
{" "}
<div className={"p6-card-desc"}>
{" "}
<div className={"description"}>
{" "}
<div className={"challenges"}>
{" "}
<p>
Challenges:
</p>
{" "}
<ul>
{" "}
<li>
High churn from poor and fragmented UX
</li>
{" "}
<li>
Scaling product features without compromising speed
</li>
{" "}
<li>
Converting freemium users into paying subscribers
</li>
{" "}
</ul>
{" "}
</div>
{" "}
<div className={"solution"}>
{" "}
<p>
How we solve them:
</p>
{" "}
<ul>
{" "}
<li>
{" Streamlined flows to improve activation and retention "}
</li>
{" "}
<li>
{" Modular UX and design systems to scale features faster "}
</li>
{" "}
<li>
{" Clean billing and plan management UX to improve conversion "}
</li>
{" "}
</ul>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
<div className={"contact-btn"}>
{" "}
<Link className={"btn"} to="/industries-rep/saas">
{" "}
<p>
Explore
</p>
{" "}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
{" "}
<div className={"p6-card"} id={"healthcare-card"}>
{" "}
<div className={"p6-card-vid"}>
{" "}
<video className={"reveal-media"} src={"/media/Custom-MVP-development.mp4"} autoPlay muted loop />
{" "}
</div>
{" "}
<div className={"p6-card-content"}>
{" "}
<div className={"heading"}>
{" "}
<h1 className={"multi-use-heading fade-text"}>
{" HIPAA-compliant design and development for health tech products "}
</h1>
{" "}
<video className={"reveal-media p6-mob-vid"} src={"/media/Custom-MVP-development.mp4"} autoPlay muted loop />
{" "}
</div>
{" "}
<div className={"p6-card-desc"}>
{" "}
<div className={"description"}>
{" "}
<div className={"challenges"}>
{" "}
<p>
Challenges:
</p>
{" "}
<ul>
{" "}
<li>
{" UX complexity in health tracking, patient records, and telehealth "}
</li>
{" "}
<li>
Data privacy and HIPAA compliance
</li>
{" "}
<li>
Building trust with patients and practitioners
</li>
{" "}
</ul>
{" "}
</div>
{" "}
<div className={"solution"}>
{" "}
<p>
How we solve them:
</p>
{" "}
<ul>
{" "}
<li>
Patient-first UX that simplifies complex workflows
</li>
{" "}
<li>
{" Secure infrastructure aligned with regulatory standards "}
</li>
{" "}
<li>
Clean, professional UI that builds user trust
</li>
{" "}
</ul>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
<div className={"contact-btn"}>
{" "}
<Link className={"btn"} to="/industries-rep/saas">
{" "}
<p>
Explore
</p>
{" "}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
{" "}
<div className={"p6-card"} id={"edtech-card"}>
{" "}
<div className={"p6-card-vid"}>
{" "}
<video className={"reveal-media"} src={"/media/Dedicated-team.mp4"} autoPlay muted loop />
{" "}
</div>
{" "}
<div className={"p6-card-content"}>
{" "}
<div className={"heading"}>
{" "}
<h1 className={"multi-use-heading fade-text"}>
{" Digital learning platforms that engage and scale "}
</h1>
{" "}
<video className={"reveal-media p6-mob-vid"} src={"/media/Dedicated-team.mp4"} autoPlay muted loop />
{" "}
</div>
{" "}
<div className={"p6-card-desc"}>
{" "}
<div className={"description"}>
{" "}
<div className={"challenges"}>
{" "}
<p>
Challenges:
</p>
{" "}
<ul>
{" "}
<li>
Low engagement in self-paced learning environments
</li>
{" "}
<li>
Accessibility compliance (ADA, WCAG)
</li>
{" "}
<li>
Performance under high concurrent user loads
</li>
{" "}
</ul>
{" "}
</div>
{" "}
<div className={"solution"}>
{" "}
<p>
How we solve them:
</p>
{" "}
<ul>
{" "}
<li>
Gamified UX to keep learners motivated
</li>
{" "}
<li>
{" Adaptive UI for different learning needs and devices "}
</li>
{" "}
<li>
{" Cloud-based, scalable architecture for education at scale "}
</li>
{" "}
</ul>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
<div className={"contact-btn"}>
{" "}
<Link className={"btn"} to="/industries-rep/saas">
{" "}
<p>
Explore
</p>
{" "}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
{" "}
<div className={"p6-card"} id={"fintech-card"}>
{" "}
<div className={"p6-card-vid"}>
{" "}
<video className={"reveal-media"} src={"/media/Product-discovery.mp4"} autoPlay muted loop />
{" "}
</div>
{" "}
<div className={"p6-card-content"}>
{" "}
<div className={"heading"}>
{" "}
<h1 className={"multi-use-heading fade-text"}>
{" Secure, compliant digital products for modern finance "}
</h1>
{" "}
<video className={"reveal-media p6-mob-vid"} src={"/media/Product-discovery.mp4"} autoPlay muted loop />
{" "}
</div>
{" "}
<div className={"p6-card-desc"}>
{" "}
<div className={"description"}>
{" "}
<div className={"challenges"}>
{" "}
<p>
Challenges:
</p>
{" "}
<ul>
{" "}
<li>
KYC, AML, and global compliance requirements
</li>
{" "}
<li>
{" Drop-offs during complex onboarding and verification flows "}
</li>
{" "}
<li>
{" Real-time integrations with payment and exchange systems "}
</li>
{" "}
</ul>
{" "}
</div>
{" "}
<div className={"solution"}>
{" "}
<p>
How we solve them:
</p>
{" "}
<ul>
{" "}
<li>
Frictionless onboarding and verification UX
</li>
{" "}
<li>
Secure UI for transactions and money movement
</li>
{" "}
<li>
{" API-driven architecture built for performance and scale "}
</li>
{" "}
</ul>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
<div className={"contact-btn"}>
{" "}
<Link className={"btn"} to="/industries-rep/saas">
{" "}
<p>
Explore
</p>
{" "}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
{" "}
{" "}
{" "}
<button id={"scrollToTopBtn"} onClick={e=>run(e,"scrollToTop()")}>
{" "}
<i className={"bi bi-arrow-up"} />
{" "}
</button>
{" "}
{" "}
{" "}
{" "}
{" "}
{" "}
{" "}
{" "}
{" "}
</>);
}

// import { useState } from 'react';
// import { Link } from 'react-router-dom';
// import useLegacy, { run } from '../useLegacy.js';
// import Navbar from '../components/Navbar.jsx';

// const assets = {
//   title: 'Contact Us | Infotive Solutions | Web Development & IT Solutions',
//   css: ['/contact-page.css', 'https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css', 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,200..800&display=swap', '/style.css', '/responsive.css', '/footer-page.css'],
//   js: [{ src: 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/gsap.min.js' }, { src: 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/ScrollTrigger.min.js' }, { src: '/script.js' }, { src: '/navbar.js' }],
// };

// const EMAIL = 'akshaypatel10.g@gmail.com';
// const BUDGETS = ['up to $1k', '$1-$2k', '$2-$5k', '$5-$10k', '>$10k'];

// const PEOPLE = [
//   { wrap: 'right-1st', box: 'shalia-details', img: 'shalia-img', inner: 'shalia-inner-details', p: 'ks', title: 'Have a project to discuss?', name: 'Nisha Patel', role: 'Account Executive', photo: '/infotive/our-team/hrr.jpeg' },
//   { wrap: 'right-2nd', box: 'polina-details', img: 'polina-img', inner: 'polina-inner-details', p: 'pc', title: 'Have a partnership in mind?', name: 'Avinash Gour', role: 'Founder & CEO', photo: '/infotive/our-team/Avinash sir - Copy.jpeg' },
// ];

// const COUNTRIES = [
//   ['UNITED STATES, DOVER', 'usa-flag.svg', ''],
//   ['SWITZERLAND, LUGANO', 'switzerland-flag.webp', 'switzerland'],
//   ['ESTONIA, TALLINN', 'estonia-flag.webp', 'estonia'],
//   ['UKRAINE, KYIV', 'ukraine-flag.svg', 'ukraine'],
// ];

// const INDUSTRIES = [
//   {
//     id: 'saas-card', tab: 'SaaS', video: '/media/saas.mp4', title: 'Scalable platforms for growth-focused teams',
//     challenges: ['High churn from poor and fragmented UX', 'Scaling product features without compromising speed', 'Converting freemium users into paying subscribers'],
//     solutions: ['Streamlined flows to improve activation and retention', 'Modular UX and design systems to scale features faster', 'Clean billing and plan management UX to improve conversion'],
//   },
//   {
//     id: 'healthcare-card', tab: 'Healthcare', video: '/media/Custom-MVP-development.mp4', title: 'HIPAA-compliant design and development for health tech products',
//     challenges: ['UX complexity in health tracking, patient records, and telehealth', 'Data privacy and HIPAA compliance', 'Building trust with patients and practitioners'],
//     solutions: ['Patient-first UX that simplifies complex workflows', 'Secure infrastructure aligned with regulatory standards', 'Clean, professional UI that builds user trust'],
//   },
//   {
//     id: 'edtech-card', tab: 'EdTech', video: '/media/Dedicated-team.mp4', title: 'Digital learning platforms that engage and scale',
//     challenges: ['Low engagement in self-paced learning environments', 'Accessibility compliance (ADA, WCAG)', 'Performance under high concurrent user loads'],
//     solutions: ['Gamified UX to keep learners motivated', 'Adaptive UI for different learning needs and devices', 'Cloud-based, scalable architecture for education at scale'],
//   },
//   {
//     id: 'fintech-card', tab: 'FinTech', video: '/media/Product-discovery.mp4', title: 'Secure, compliant digital products for modern finance',
//     challenges: ['KYC, AML, and global compliance requirements', 'Drop-offs during complex onboarding and verification flows', 'Real-time integrations with payment and exchange systems'],
//     solutions: ['Frictionless onboarding and verification UX', 'Secure UI for transactions and money movement', 'API-driven architecture built for performance and scale'],
//   },
// ];

// export default function ContactPage() {
//   const [budget, setBudget] = useState('');
//   const [fileName, setFileName] = useState('Attach file');
//   useLegacy(assets);

//   return (
//     <>
//       <div id="navbar-container" style={{ zIndex: 9999, position: 'relative' }}><Navbar /></div>

//       <div className="contact-page">
//         <span className="contact-heading">
//           <p className="p-text">WE TURN BOLD IDEAS INTO SUCCESSFUL PRODUCTS</p>
//           <h1 className="contact-heading-text multi-use-heading fade-text">Got an idea?</h1>
//           <h1 className="contact-heading-text multi-use-heading fade-text">Let's talk!</h1>
//         </span>

//         <div className="form-section">
//           <div className="contact-left">
//             <form id="emailForm" action={`https://formsubmit.co/${EMAIL}`} method="POST" encType="multipart/form-data">
//               <input type="hidden" name="_subject" value="New project enquiry" />
//               <input type="hidden" name="Budget" value={budget} />
//               <input type="text" name="_honey" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />

//               <div className="form-input">
//                 <div className="form-input-inner-content">
//                   <span>
//                     <label htmlFor="userName">Your Name</label><br />
//                     <input type="text" id="userName" name="name" placeholder="ENTER YOUR NAME" required /><br />
//                   </span>
//                   <span>
//                     <label htmlFor="userEmail">Your Email</label><br />
//                     <input type="email" id="userEmail" name="email" placeholder="ENTER YOUR EMAIL" required /><br />
//                   </span>
//                 </div>
//                 <label htmlFor="userMessage">Message</label><br />
//                 <textarea id="userMessage" name="message" placeholder="Tell us about your project" rows="3" required />
//               </div>

//               <div className="attach-btn">
//                 <label htmlFor="fileInput" className="attach-btn">
//                   <img src="/images/clip.svg" alt="" />{' '}
//                   <span id="fileNameDisplay">{fileName}</span>
//                 </label>
//                 <input type="file" id="fileInput" name="attachment" onChange={(e) => setFileName(e.target.files[0]?.name || 'Attach file')} />
//               </div>

//               <div className="budget-btn-cont">
//                 <p style={{ color: 'white' }}>Your budget for this project?</p>
//                 <div className="budget-btn">
//                   {BUDGETS.map((option) => (
//                     <span key={option} className="budget-option" role="button" tabIndex={0}
//                       style={budget === option ? { background: '#fff', color: '#000' } : undefined}
//                       onClick={() => setBudget(option)}
//                       onKeyDown={(e) => e.key === 'Enter' && setBudget(option)}>
//                       {option}
//                     </span>
//                   ))}
//                 </div>
//                 <div className="terms-btn">
//                   <div className="contact-btn">
//                     <button type="submit" className="btn last-btn"><p>submit</p></button>
//                   </div>
//                   <p>
//                     By clicking this button you accept <br />
//                     <Link to="/terms-of-use">Terms of Service</Link> and <Link to="/privacy-policy">Privacy Policy</Link>
//                   </p>
//                 </div>
//               </div>
//             </form>
//           </div>

//           <div className="form-right-part">
//             <div className="project-to-discuss">
//               {PEOPLE.map((person) => (
//                 <span key={person.name} className={person.wrap}>
//                   <h1 className="have-project">{person.title}</h1>
//                   <span className={person.box}>
//                     <img src={person.photo} alt={person.name} className={person.img} />
//                     <span className={person.inner}>
//                       <h4 className={`${person.p}-name`}>{person.name}</h4>
//                       <p className={`${person.p}-role`}>{person.role}</p>
//                       <p className={`${person.p}-id`}>
//                         <img src="/pictures/copy-filled-icon.svg" alt="" className="copy-icon" />{' '}
//                         <a href={`mailto:${EMAIL}`} style={{ textDecoration: 'none', color: 'white' }}><u>{EMAIL}</u></a>
//                       </p>
//                     </span>
//                     <img src="/pictures/social-media-logos/linkedin-alt.svg" alt="" />
//                   </span>
//                 </span>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="collaborating-across-borders">
//         <span>
//           <p className="ww-text">WORLDWIDE, WHERE YOU NEED US</p>
//           <h1 className="collaborating-text multi-use-heading fade-text">Collaborating across borders to deliver seamless solutions — wherever you are</h1>
//         </span>
//       </div>

//       <div className="map-frame"><img src="/pictures/map-frame.webp" alt="" /></div>

//       {COUNTRIES.map(([name, flag, extra], i) => (
//         <div key={name} className={i === COUNTRIES.length - 1 ? 'country last-country' : 'country'}>
//           <span className="country-details">
//             {i === 0 ? (
//               <>
//                 <span className="country-flag"><img src={`/pictures/flags-logo/${flag}`} alt="" className="flag-logo" /></span>
//                 <span className="country-name"><p className="country-text">{name}</p></span>
//               </>
//             ) : (
//               <>
//                 <img src={`/pictures/flags-logo/${flag}`} alt="" className={`flag-logo ${extra}`} />
//                 <p className="country-text">{name}</p>
//               </>
//             )}
//           </span>
//         </div>
//       ))}

//       <div className="page6">
//         <div className="heading">
//           <p className="multi-use-p">Key Industries</p>
//           <h1 className="multi-use-heading fade-text">Our areas of expertise</h1>
//         </div>
//         <div className="page6-btn">
//           {INDUSTRIES.map((item, i) => (
//             <button key={item.id} type="button" className={i === 0 ? 'industry-btn active' : 'industry-btn'} data-target={item.id}>{item.tab}</button>
//           ))}
//         </div>
//         <div className="p6-wrapper">
//           {INDUSTRIES.map((item) => (
//             <div key={item.id} className="p6-card" id={item.id}>
//               <div className="p6-card-vid">
//                 <video className="reveal-media" src={item.video} autoPlay muted loop playsInline />
//               </div>
//               <div className="p6-card-content">
//                 <div className="heading">
//                   <h1 className="multi-use-heading fade-text">{item.title}</h1>
//                   <video className="reveal-media p6-mob-vid" src={item.video} autoPlay muted loop playsInline />
//                 </div>
//                 <div className="p6-card-desc">
//                   <div className="description">
//                     <div className="challenges">
//                       <p>Challenges:</p>
//                       <ul>{item.challenges.map((text) => <li key={text}>{text}</li>)}</ul>
//                     </div>
//                     <div className="solution">
//                       <p>How we solve them:</p>
//                       <ul>{item.solutions.map((text) => <li key={text}>{text}</li>)}</ul>
//                     </div>
//                   </div>
//                 </div>
//                 <div className="contact-btn">
//                   <Link className="btn" to="/industries-rep/saas"><p>Explore</p></Link>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       <button id="scrollToTopBtn" type="button" onClick={(e) => run(e, 'scrollToTop()')}>
//         <i className="bi bi-arrow-up" />
//       </button>
//     </>
//   );
// }
