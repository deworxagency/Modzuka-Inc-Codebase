import "../styles/hero.css"
import hero from "../assets/images/hero.jpg"

function Hero(){

return(

<section
className="hero"
style={{backgroundImage:`url(${hero})`}}
>

<div className="hero-overlay">

<p className="hero-sub">
MODZUKA INC ATTORNEYS
</p>

<h1>
Professional Legal Services <br/>
Built on Experience and Integrity
</h1>

<p className="hero-description">
Providing trusted legal representation to individuals,
families and businesses for more than a decade.
</p>

</div>

</section>

)

}

export default Hero