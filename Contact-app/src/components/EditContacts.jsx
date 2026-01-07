import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

const EditContact = ({ contacts, updateContactHandler }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const contact = contacts.find((c) => c.id === id);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (contact) {
      setName(contact.name);
      setEmail(contact.email);
    }
  }, [contact]);

  const update = async (e) => {
    e.preventDefault();
    if (!name || !email) {
      alert("All fields are mandatory!");
      return;
    }

    updateContactHandler({ id, name, email });
    navigate("/");
  };

  return (
    <div className="ui main" style={{ marginTop: "80px" }}>
      <h2>Edit Contact</h2>

      <form onSubmit={update} className="ui form">
        <div className="field">
          <label>Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="field">
          <label>Email</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <button className="ui button blue">Update</button>
      </form>
    </div>
  );
};

export default EditContact;
