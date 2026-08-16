import { Link } from "react-router-dom"
import Logo from "./Logo.jsx"
import Contact from "./Contact.jsx"
export default function FooterAlt(props)
{
    return(<footer className={props.className}>
        <div className="footer-tradeMark-section">
            <Logo className="logo-contents-footer"/>
        </div>
        <div className="footer-contact-section">
            <div className="contact-surround">
                <Contact
                    text="Lincoln Office Park, Braamfontien"
                    imageSrc="/Images/map pin iconAlt.webp"
                    link="https://maps.app.goo.gl/MkwepwzWY5u89UHj7"
                />
                <Contact
                    text="mdinakhumbo@gmail.com"
                    imageSrc="/Images/gmail.webp"
                    link="mailto:mdinakhumbo@gmail.com"
                />
                <Contact
                    text="LinkedIn"
                    imageSrc="/Images/linkedinAlt.webp"
                    link="https://www.linkedin.com/in/khumbo-mdina-053a51263/"
                    extraClass="linkedIn-link"
                />
            </div>
        </div>
        <div className="footer-browse-section">
            <Link to="/" className="footer-links" onClick={props.pageReloader}>Shop </Link>
            <Link to="/attribution" className="footer-links">Attribution</Link>
            <a href="https://my-portfolio-b108b8.webflow.io/" className="footer-links">Portfolio</a>
        </div>
    </footer>)
}