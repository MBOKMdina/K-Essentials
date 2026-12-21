import React from "react";
import { Link } from "react-router-dom";

export default function Attribution()
{
    React.useEffect(() => {
    document.body.classList.add('body-attributions');
    return () => {
        document.body.classList.remove('body-attributions');
    };
    }, []);

    function BackLink() 
    {
        window.history.back();
    }
    
    return(<div className="credits">
        <div className="credits-heading">Credits/sources</div>
        <a href="https://depositphotos.com/photo/the-light-trails-56452191.html">The light trails on the modern building background in shanghai china. — Photo by gjp1991</a>
        <a href="https://depositphotos.com/photo/urban-road-trace-evening-150487628.html">Urban road trace in the evening — Photo by wangsong</a>
        <a href="https://www.flaticon.com/free-icon/search_17216943?term=search&page=1&position=23&origin=tag&related_id=17216943">Magnifying glass icons created by Icon Desai - Flaticon</a>
        <a href="http://flaticon.com/free-icon/shopping-cart_10252872?term=basket&related_id=10252872&origin=search&k=1751622956350&log-in=google">Shopping cart icons created by vectaicon - Flaticon</a>
        <a href="https://www.flaticon.com/free-icon/cancel_722133?term=close&page=1&position=78&origin=tag&related_id=722133">Close icons created by edt.im - Flaticon</a>
        <a href="https://www.flaticon.com/free-icon/shop_5178544?term=shop&page=1&position=30&origin=search&related_id=5178544">Shop icons created by Yogi Aprelliyanto - Flaticon</a>
        <a href="https://www.flaticon.com/free-icon/circle_14025691?term=location&page=1&position=51&origin=tag&related_id=14025691">Address icons created by hqrloveq - Flaticon</a>
        <a href="https://www.flaticon.com/free-icon/arrow_5772124?term=back+arrow&page=2&position=7&origin=search&related_id=5772124">Back button icons created by ahmedagrma - Flaticon</a>
        <a href="https://www.flaticon.com/free-icon/linkedin_3536505?term=linkedin&page=1&position=1&origin=search&related_id=3536505">Linkedin icons created by riajulislam - Flaticon</a>
        <a href="https://www.flaticon.com/free-icon/email_181535?term=mail&page=1&position=63&origin=search&related_id=181535">Email icons created by Chanut - Flaticon</a>
        <div onClick={BackLink} className="link-back"><img className="previouse-page"src="/Images/previouse-page.webp"/> Previouse page</div>
    </div>)
}