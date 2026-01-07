import { useLocation, useNavigate } from "react-router-dom";
import userImage from "../images/user.png";

const ContactCard = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // safety check (important)
  if (!location.state || !location.state.contact) {
    return <h3>No contact data available</h3>;
  }

  const { id, name, email } = location.state.contact;

return (
    <div className="ui main" style={{ marginTop: "70px" }}>
        <div className="ui card centered">
            <div className="image">
                <img src={userImage} alt="user" />
            </div>

            <div className="content">
                <div className="header">{name}</div>
                <div className="meta">{email}</div>
                <div className="description">
                    {name} | {email}
                </div>
            </div>
        </div>
        <div className="center-div">
            <button className="ui button blue center" onClick={() => navigate("/")}>
                Back to Contact List
            </button>
        </div>
    </div>
);
};

export default ContactCard;