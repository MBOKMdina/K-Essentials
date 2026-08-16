export default function Contact(props)
{
    return(<a href={props.link} className={`footer-links footer-contact-links ${props.extraClass}`}>
        <img src={props.imageSrc} className="contact-icons"/>
        <div className="link-text">{props.text}</div>
    </a>)
}