import Hero from "../components/Hero";
import "../styles/home.css";
import { useNavigate } from "react-router-dom";

function Home() {

const navigate = useNavigate();

/* CONSULT BUTTON HANDLER */
const handleConsult = (e) => {

  if (e) e.stopPropagation();

  navigate("/contact");

};

return(

<>

<Hero/>

<section className="about-section">

<h2>About Modzuka Inc Attorneys</h2>

<p>
Modzuka Inc Attorneys is a professional law firm based in Pretoria,
providing reliable and strategic legal services to individuals,
families and businesses. Our firm is built on the principles of
integrity, professionalism and dedication to our clients.
</p>

<p>
With over 15 years of combined legal experience, our team is committed
to delivering practical legal solutions and strong representation
across a wide range of legal matters. We believe in building strong,
long-term relationships with our clients while ensuring that every
legal matter is handled with the highest level of care and attention.
</p>

</section>

<section className="stats-section">

<div className="stats-grid">

<div className="stat-card">
<h3>15+</h3>
<p>Years of Legal Experience</p>
</div>

<div className="stat-card">
<h3>1000+</h3>
<p>Cases Successfully Handled</p>
</div>

<div className="stat-card">
<h3>98%</h3>
<p>Client Satisfaction</p>
</div>

</div>

</section>

<section className="practice-section">

<h2>Our Practice Areas</h2>

<div className="practice-grid">

<div className="practice-card">
<h3>Litigation & Dispute Resolution</h3>
<p>
Professional legal representation in civil litigation,
personal injury claims and medical malpractice matters.
Our firm is committed to protecting our clients'
rights and achieving favourable outcomes in complex disputes.
</p>
</div>

<div className="practice-card">
<h3>Family & Estate Law</h3>
<p>
We assist clients with divorce proceedings, family law
matters and the administration of deceased estates,
providing compassionate guidance during legally
sensitive situations.
</p>
</div>

<div className="practice-card">
<h3>Property & Conveyancing</h3>
<p>
Our firm provides reliable legal services for property
transactions including conveyancing, property transfers
and related legal documentation.
</p>
</div>
        
<div className="practice-card">
<h3>Commercial Law</h3>
<p>
Our firm provides strategic legal services in commercial law,
with a focus on contract law, intellectual property, cyber law
and competition law. We assist businesses with navigating
complex legal frameworks, protecting their interests and
ensuring compliance in a rapidly evolving commercial landscape.
</p>
</div>

<div className="practice-card">
<h3>Contracts & Notarial Services</h3>
<p>
We draft, review and authenticate a wide range of legal
documents including commercial contracts and official
notarial services for individuals and businesses.
</p>
</div>

</div>

</section>

<section className="process-section">

<h2>Our Legal Process</h2>

<div className="process-grid">

<div className="process-card">
<h3>1. Consultation</h3>
<p>
We begin by understanding your situation and providing
professional legal advice tailored to your circumstances.
</p>
</div>

<div className="process-card">
<h3>2. Strategy</h3>
<p>
Our legal team develops a clear and effective strategy
to address your legal matter.
</p>
</div>

<div className="process-card">
<h3>3. Representation</h3>
<p>
We represent your interests with professionalism,
experience and dedication.
</p>
</div>

</div>

</section>

<section className="cta-section">

<h2>Speak With Our Legal Team</h2>

<p>
If you require professional legal assistance or would like
to schedule a consultation, our team is ready to assist you.
</p>

<button
className="cta-btn"
onClick={handleConsult}
>
Request Consultation
</button>

</section>

</>

);

}

export default Home;

