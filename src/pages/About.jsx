import pickleballImage from "../assets/pickleball.jpg";
import "./About.css";

function About() {
    return (
        <section className="about-page">
            <h2>About Pickleball Match Journal</h2>
            <img
                src={pickleballImage}
                alt="Outdoor pickleball courts with a net"
                className="about-image"
            />

            <p>
                Pickleball Match Journal is an application designed
                to help pickleball players record their matches
                and track their performance.
            </p>

            <h3>Application Features</h3>

            <ul>
                <li>Record pickleball matches and scores.</li>
                <li>Edit or delete previous matches.</li>
                <li>Filter match history by wins and losses.</li>
                <li>View overall match statistics.</li>
            </ul>

            <h3>Project Purpose</h3>

            <p>
                This application was developed as a LaunchCode
                Unit 1 Final Project using React, JavaScript,
                HTML, and CSS.
            </p>
        </section>
    );
}

export default About;