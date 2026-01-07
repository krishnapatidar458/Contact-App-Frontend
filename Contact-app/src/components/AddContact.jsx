import { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddContact = ({ addContactHandler }) => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const addContact = (e) => {
    e.preventDefault();
    if (!name || !email) {
      alert("All the fields are mandatory!");
      return;
    }

    addContactHandler({ name, email });
    setName("");
    setEmail("");
    navigate("/"); 
  };

  return (
    <div className="ui main" style={{ marginTop: "80px" }}>
      <h2>Add Contact</h2>

      <form onSubmit={addContact} className="ui form">
        <div className="field">
          <label>Name</label>
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="field">
          <label>Email</label>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <button className="ui button blue">Add Contact</button>
      </form>
    </div>
  );
};

export default AddContact;
