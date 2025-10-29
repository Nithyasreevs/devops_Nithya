
import { useState } from 'react'

function App() {
    const [name, setName] = useState("");
    const [mail, setMail] = useState("");
    const [role, setRole] = useState("");
    const [msg, setMsg] = useState("");

    const validate = () => {
        if (name.trim() === "") {
            setMsg("Name is required");
            return false;
        }
        if (mail.trim() === "" || !mail.includes("@")) {
            setMsg("Enter valid email");
            return false;
        }
        if (role.trim() === "") {
            setMsg("Enter your role");
            return false;
        }
        setMsg("All validated");
        return true;
    }

    const handleForm = (e) => {
        e.preventDefault();
        if (validate()) {
            console.log("Name: " + name);
            console.log("Email: " + mail);
            console.log("Role: " + role);
        }
    }

    return (
        <div>
            <h2>Simple Validation Form</h2>
            <form onSubmit={handleForm}>
                <textarea
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <input
                    type="email"
                    placeholder="Email"
                    value={mail}
                    onChange={(e) => setMail(e.target.value)}
                />
                <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                >
                    <option value="">Select your role</option>
                    <option value="Developer">Developer</option>
                    <option value="Designer">Designer</option>
                    <option value="Manager">Manager</option>
                </select>
                <button type="submit">Submit</button>
            </form>
            {msg && <p>{msg}</p>}
        </div>
    )
}

export default App;
