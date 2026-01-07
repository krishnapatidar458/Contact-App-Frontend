import userIcon from "../images/user.png";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const CardContact = ({ contact, clickHandler }) => {
  const { id, name, email } = contact;
  const navigate = useNavigate();
  const [showConfirm, setShowConfirm] = useState(false);

  const handleDelete = (e) => {
    e.stopPropagation(); 
    setShowConfirm(true);
  };

  const confirmDelete = () => {
    clickHandler(id);
    setShowConfirm(false);
  };

  const cancelDelete = () => {
    setShowConfirm(false);
  };

  return (
    <div className="item">
      <img className="ui avatar image" src={userIcon} alt="userIcon" />

      <div
        className="content"
        onClick={() =>
          navigate(`/contact/${id}`, { state: { contact } })
        }
        style={{ cursor: "pointer" }}
      >
        <div className="header">{name}</div>
        <div>{email}</div>
      </div>

      <i
        className="trash alternate outline icon right floated"
        style={{ color: "red", marginLeft: "7px", marginTop: "7px", cursor: "pointer" }}
        onClick={handleDelete}
      ></i>
      
      <i
        className="edit alternate outline icon right floated"
        style={{ color: "blue", marginTop: "7px", cursor: "pointer" }}
        onClick={() => navigate(`/editcontact/${id}`)}
      ></i>

      {showConfirm && (
        <div className="ui mini modal active">
          <div className="header">Delete Contact</div>
          <div className="content">
            <p>
              Are you sure you want to delete <strong>{name}</strong>?
            </p>
          </div>
          <div className="actions">
            <button
              className="ui button"
              onClick={cancelDelete}
            >
              Cancel
            </button>
            <button
              className="ui red button"
              onClick={confirmDelete}
            >
              Delete
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CardContact;
