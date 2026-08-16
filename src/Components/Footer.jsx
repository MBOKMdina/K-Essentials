import Logo from "./Logo.jsx"
import { Link } from "react-router-dom"
import Contact from "./Contact.jsx"

export default function Footer(props)
{
    return(<footer className={props.className}>
        <div className="block shop-description-block">
            <Logo className="logo-contents-footer"/>
            <div className="shop-description">From essential needs to luxury items, we probably have what your looking for</div>
        </div>
        <div className="block browse-block">
            <div className="in-footer-header">Browse</div>
            <Link to="/" className="footer-links" onClick={props.pageReloader}>Shop </Link>
            <Link to="/attribution" className="footer-links">Attribution</Link>
            <a href="https://my-portfolio-b108b8.webflow.io/" className="footer-links">Portfolio</a>
        </div>
        <div className="block contact-block">
            <div className="in-footer-header contact-h1">Contact</div>
            <Contact
                text="Lincoln Office Park, Braamfontien"
                imageSrc="/Images/map pin icon.webp"
                link="https://maps.app.goo.gl/MkwepwzWY5u89UHj7"
            />
            <Contact
                text="mdinakhumbo@gmail.com"
                imageSrc="/Images/gmail.webp"
                link="mailto:mdinakhumbo@gmail.com"
            />
            <Contact
                text="LinkedIn"
                imageSrc="/Images/linkedin.webp"
                link="https://www.linkedin.com/in/khumbo-mdina-053a51263/"
                extraClass="linkedIn-link"
            />
        </div>
    </footer>)
}