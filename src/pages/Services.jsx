import { useState, useLayoutEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "../styles/services.css";
import hero from "../assets/images/services-hero.jpg";

function Services() {

const [openService, setOpenService] = useState(null);

const navigate = useNavigate();
const location = useLocation();

/* SERVICES DATA */

const services = [

{
id: "civil-litigation",
title: "Civil Litigation",
summary: "Professional legal representation in civil disputes.",
details: `Our firm represents clients in civil disputes including
contract disputes, damages claims and property related matters.
We aim to resolve disputes efficiently while protecting our
clients' legal rights and interests.`
},

{
id: "personal-injury",
title: "Personal Injury",
summary: "Legal representation for accident and injury related claims.",
details: `If you have suffered injuries due to negligence or accidents,
our attorneys can assist with compensation claims and legal
processes to ensure your rights are properly represented.`
},

{
id: "deceased-estates",
title: "Deceased Estates",
summary: "Professional assistance with the administration of estates.",
details: `We assist families with the administration of deceased
estates including reporting estates, preparing required
documentation and ensuring proper distribution of assets
in accordance with legal requirements.`
},

{
id: "divorce-family",
title: "Divorce & Family Matters",
summary: "Legal support for divorce and family related matters.",
details: `Our attorneys provide professional guidance in divorce
proceedings, maintenance matters, custody arrangements
and other sensitive family law matters with care and
professionalism.`
},

{
id: "contracts",
title: "Contracts",
summary: "Drafting, reviewing and negotiating legal agreements.",
details: `We assist individuals and businesses with drafting,
reviewing and negotiating contracts to ensure legal
protection and compliance with applicable laws.`
},

{
id: "commercial-law",
title: "Commercial Law",
summary: "Strategic legal services for businesses across key commercial areas.",
details: `Our firm provides legal expertise in commercial law,
specialising in contract law, intellectual property, cyber law
and competition law. We assist businesses in navigating complex
legal frameworks, ensuring compliance, and protecting their
commercial interests in a dynamic environment.`
},

{
id: "conveyancing",
title: "Conveyancing",
summary: "Legal assistance with property transfers.",
details: `Our firm provides conveyancing services for property
transactions, assisting with the legal transfer of
ownership and ensuring that property transactions
are completed smoothly and lawfully.`
},

{
id: "notary-services",
title: "Notary Services",
summary: "Certification and notarisation of legal documents.",
details: `We provide professional notary services including
the authentication, certification and notarisation
of legal documents where required.`
},

{
id: "medical-malpractice",
title: "Medical Malpractice",
summary: "Legal representation for victims of medical negligence.",
details: `Our attorneys represent clients who have suffered harm
as a result of medical negligence or malpractice,
helping them pursue appropriate legal remedies.`
}

];

/* CARD TOGGLE */

const toggleService = (index) => {
setOpenService(openService === index ? null : index);
};

/* CONSULT BUTTON HANDLER */

const handleConsult = (e) => {

if (e) e.stopPropagation();

navigate("/contact");

window.scrollTo({
top: 0,
behavior: "smooth"
});

};

/* HANDLE FOOTER SERVICE LINK */

useLayoutEffect(() => {

const hash = location.hash.replace("#", "");

if (!hash) return;

const index = services.findIndex(service => service.id === hash);

if (index !== -1) {

setOpenService(index);

requestAnimationFrame(() => {

const element = document.getElementById(hash);

if (element) {

element.scrollIntoView({
behavior: "smooth",
block: "center"
});

}

});

}

}, [location]);


return(

<>

{/* HERO */}

<section
className="services-hero"
style={{ backgroundImage: `url(${hero})` }}
>

<div className="services-hero-overlay">

<h1>Our Legal Services</h1>

<p>
Modzuka Inc Attorneys provides professional legal services
to individuals, families and businesses. With years of
experience and a commitment to excellence, our firm delivers
reliable legal guidance and strong representation across
multiple areas of law.
</p>

</div>

</section>


{/* SERVICES CONTENT */}

<section className="services">

{/* INTRO */}

<div className="services-header">

<h2>Areas of Practice</h2>

<p className="services-intro">
Our firm provides a broad range of legal services designed
to protect the interests of our clients. Click on any
practice area below to learn more about how we can assist you.
</p>

</div>


{/* SERVICES GRID */}

<div className="services-grid">

{services.map((service, index) => (

<div
id={service.id}
className={`service-card ${openService === index ? "active" : ""}`}
key={index}
onClick={() => toggleService(index)}
>

<h3>{service.title}</h3>

<p>{service.summary}</p>

{openService === index && (

<div className="service-expanded">

<p>{service.details}</p>

<button
className="service-consult-btn"
onClick={handleConsult}
>
Request Consultation
</button>

</div>

)}

</div>

))}

</div>


{/* APPROACH */}

<section className="services-approach">

<h2>Our Approach to Legal Representation</h2>

<div className="approach-grid">

<div className="approach-card">
<h3>Understanding Your Situation</h3>
<p>
Every legal matter begins with understanding our client’s
circumstances. We take the time to listen, evaluate the
situation and determine the most effective legal strategy.
</p>
</div>

<div className="approach-card">
<h3>Strategic Legal Guidance</h3>
<p>
Our attorneys provide clear and practical legal advice
designed to protect your interests and guide you through
every stage of the legal process.
</p>
</div>

<div className="approach-card">
<h3>Professional Representation</h3>
<p>
Whether negotiating agreements or representing clients
in court, our firm delivers dedicated and professional
legal representation.
</p>
</div>

</div>

</section>


{/* CLIENTS */}

<section className="services-clients">

<h2>Who We Assist</h2>

<div className="clients-grid">

<div>
<h3>Individuals</h3>
<p>
Legal support for personal matters including injury
claims, family matters and estate administration.
</p>
</div>

<div>
<h3>Families</h3>
<p>
Professional legal assistance for sensitive family
matters including divorce, custody arrangements
and estate matters.
</p>
</div>

<div>
<h3>Businesses</h3>
<p>
Reliable legal services for contracts, disputes
and commercial legal matters affecting businesses.
</p>
</div>

</div>

</section>


{/* CTA */}

<section className="services-cta">

<h2>Schedule a Consultation</h2>

<p>
If you require legal advice or representation, our team
is ready to assist you. Contact Modzuka Inc Attorneys
today to discuss your legal matter with an experienced
attorney.
</p>

<button
className="services-btn"
onClick={handleConsult}
>
Request Consultation
</button>

</section>

</section>

</>

)

}

export default Services;