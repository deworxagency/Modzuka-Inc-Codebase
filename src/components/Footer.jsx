import "../styles/footer.css";
import { Link } from "react-router-dom";

function Footer(){

return(

<footer className="footer">

<div className="footer-grid">

<div>

<h3>Modzuka Inc Attorneys</h3>

<p>
Professional legal services delivered with dedication,
integrity and client-focused representation.
</p>

<p>
Our firm is committed to providing clear legal guidance,
strategic solutions, and reliable representation across a
range of legal matters. We work closely with every client
to ensure their rights are protected and their legal
objectives are pursued with diligence and professionalism.
</p>

</div>

<div>

<h4>Practice Areas</h4>

<ul>
<li><Link to="/services#civil-litigation">Civil Litigation</Link></li>
<li><Link to="/services#personal-injury">Personal Injury</Link></li>
<li><Link to="/services#deceased-estates">Deceased Estates</Link></li>
<li><Link to="/services#divorce-family">Divorce & Family Law</Link></li>
<li><Link to="/services#contracts">Contracts</Link></li>
<li><Link to="/services#conveyancing">Conveyancing</Link></li>
<li><Link to="/services#notary-services">Notary Services</Link></li>
<li><Link to="/services#medical-malpractice">Medical Malpractice</Link></li>
<li><Link to="/services#commercial-law">Commercial Law</Link></li>
</ul>

</div>

<div>

<h4>Office Location</h4>

<p>
28 Church Square <br/>
Suite 720-723 <br/>
Pretoria 0001
</p>

<p>
P.O. BOX 12547 <br/>
The Tramshed <br/>
0126
</p>

<p>
Tel: 012 321 1026<br/>
Work: 012 321 0426<br/>
Email: <a href="mailto:modzukaattorneys@gmail.com">modzukaattorneys@gmail.com</a>
</p>


</div>

</div>

<div className="footer-bottom">

© {new Date().getFullYear()} Modzuka Inc Attorneys

</div>

</footer>

)

}

export default Footer