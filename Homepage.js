import { useState } from "react";
import { Link } from "react-router-dom";
import { doctors } from "../data/doctors";

function HomePage() {
    const [q, setQ] = useState("");
    const filter = doctors.filter(d => d.name.toLowerCase().includes(q.toLowerCase()));

    return (
        <div>
            <h2>Doctors</h2>
            <input placeholder="Search doctor" onChange={(e) => setQ(e.target.value)} />
        <div>
            {filter.map(d => (
                <div key={d.id} style={{ border: "1px solid #ccc", margin: 10, padding: 10 }}>
                    <img src={d.img} width={80} />
                    <h4>{d.name}</h4>
                    <p>{d.spec}</p>
                    <p>{d.available ? "Available" : "Unavailable"}</p>
                    <Link to={`/doctor/${d.id}`}>View</Link>
                </div>
            ))}    
        </div>
    </div>
    );
}

export default HomePage;