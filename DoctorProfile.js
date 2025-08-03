import { useParams } from "react-router-dom";
import { useState } from "react";
import { doctors } from "../data/doctors";

function DoctorProfile() {
    const { id } = useParams();
    const doc = doctors.find(d => d.id === id);
    const [form, setForm] = useState({ name: "", email: "", slot: doc?.slots[0] || "" });
    const [done, setDone] = useState(false);

    if (!doc) return <p>Doctor not found</p>;

    const book = (e) => {
        e.preventDefault();
        setDone(true);
    };

    return (
        <div>
            <h2>{doc.name}</h2>
            <p>{doc.spec}</p>
            <p>{doc.about}</p>
            {doc.available ? (
                done ? (
                    <p>Appointment Booked ✅</p>
                ) : (
                    <form onSubmit={book}>
                        <input placeholder="Name" onChange={(e) => setForm({ ...form, name: e.target.value })} required /><br />
                        <input type="email" placeholder="Email" onChange={(e) => setForm({ ...form, email: e.target.value })} required /><br />
                        <select onChange={(e) => setForm({ ...form, slot: e.target.value })}>
                            {doc.slots.map(s => <option key={s}>{s}</option>)}
                        </select><br />
                        <button type="submit">Book</button>
                        
                    </form>
                
                ) : <p>Not available</p>}
                
        </div>
    );    
}        
export default DoctorProfile;
✅ 