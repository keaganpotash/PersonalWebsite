import "./Hobbies.css";

const hobbies = [
    {
        title: "UVic Quantum Computing Club",
        description:
            "I started and am the President of the UVic Quantum Computing club. Through this club I am building resources and a network for other students interested in quantum computing.",
    },
    {
        title: "Hockey",
        description: "Playing hockey has been a big part of my life since childhood.",
    },
    {
        title: "Free Diving",
        description:
            "There is an amazing world within the ocean around Vancouver Island and I have been exploring it. From kelp forests to large underwater rock formations under the ocean is beautiful.",
    },
];

function Hobbies() {
    return (
        <section className="hobbies-section" id="hobbies">
            <h2>Hobbies</h2>
            <div className="hobbies-list">
                {hobbies.map((hobby, idx) => (
                    <div className="hobby-card" key={idx}>
                        <h3>{hobby.title}</h3>
                        <p>{hobby.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Hobbies;
