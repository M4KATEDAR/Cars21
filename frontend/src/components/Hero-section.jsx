import './hero-section.css';

function HeroSection(){
    return (
        <>
        <div className="hero">

    <div className="content">

        <h1>Build Your Digital Future With Us</h1>

        <p>
            We create modern websites and digital solutions
            to help businesses grow faster in the digital world.
        </p>

        <button
            type="button"
            onClick={() => window.location.assign('https://www.avadhweb.com#home')}
        >
            Get Started
        </button>

        <button
            type="button"
            onClick={() => window.location.assign('https://www.avadhweb.com#home')}
        >
            Learn More
        </button>

    </div>


    <div className="image">

        <h1>WEB</h1>

        <h2>Creative Digital Solutions</h2>

    </div>

</div>

        </>

    );
}
export default HeroSection;