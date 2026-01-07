import ContactCard from "./ContactCard";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const ContactList = ({ contacts, getContactId }) => {
  const navigate = useNavigate();
  const [term, setTerm] = useState("");

  const deleteContactHandler = (id) => {
    getContactId(id);
  };

  const searchResults = contacts.filter((contact) =>
    contact.name.toLowerCase().includes(term.toLowerCase())
  );

  const renderContactList =
    searchResults.length === 0 ? (
      <div className="ui message">
        <div className="header">No Contacts Found</div>
        <p>Try a different name.</p>
      </div>
    ) : (
      searchResults.map((contact) => (
        <ContactCard
          key={contact.id}
          contact={contact}
          clickHandler={deleteContactHandler}
        />
      ))
    );

  return (
    <div className="ui celled list" style={{ marginTop: "75px" }}>
      <div className="ui clearing segment">
        <h3 className="ui left floated header" style={{ paddingTop: "10px" }}>
          Contact List
        </h3>

        <button
          className="ui right floated blue button"
          onClick={() => navigate("/addcontact")}
        >
          <i className="plus icon"></i>
          Add Contact
        </button>
      </div>

      {/* ✅ SEARCH INPUT */}
      <div className="ui search" style={{ marginBottom: "15px" }}>
        <div className="ui icon input fluid">
          <input
            type="text"
            placeholder="Search Contacts"
            className="prompt"
            value={term}
            onChange={(e) => setTerm(e.target.value)}
          />
          <i className="search icon"></i>
        </div>
      </div>

      {renderContactList}
    </div>
  );
};

export default ContactList;
