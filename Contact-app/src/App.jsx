import {useState, useEffect} from 'react';
import { BrowserRouter, Routes, Route} from 'react-router-dom';
import {v4 as uuidv4} from 'uuid';
import api from './api/contacts';
import EditContact from "./components/EditContacts";
import Header from './components/Header';
import AddContact from './components/AddContact';
import ContactList from './components/ContactList';
import ContactDetail from './components/ContactDetail';


function App() {

  const [contacts, setContacts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  const retrieveContacts = async () => {
    const response = await api.get("/contacts");
    return response.data;
  };

  useEffect(() => {
    const getAllContacts = async () => {
      const allContacts = await retrieveContacts();
      if (allContacts) setContacts(allContacts);
    };
    getAllContacts();
  }, []);

  const searchHandler = (searchTerm) => {
    setSearchTerm(searchTerm);
    if (searchTerm !== "") {
      const newContactList = contacts.filter((contact) => {
        return Object.values(contact)
          .join(" ")
          .toLowerCase()
          .includes(searchTerm.toLowerCase());
      });
      setSearchResults(newContactList);
    }else{
      setSearchResults(contacts);
    }
  };

  
  const addContactHandler = async (contact) => {
    console.log(contact);
    const request = {
      id:uuidv4(),
      ...contact
    }
    const response = await api.post("/contacts", request);
    setContacts([...contacts, response.data]);
  };
  
  const updateContactHandler = async (contact) => {
    const response = await api.put(`/contacts/${contact.id}`, contact);
    
    setContacts(
      contacts.map((c) =>
        c.id === contact.id ? response.data : c
      )
    );
  };
  
  const removeContactHandler = async (id) => {
    await api.delete(`/contacts/${id}`);
    setContacts(contacts.filter((c) => c.id !== id)); 
  };

  return (
    <div className="ui container">
      <BrowserRouter>
        <Header />
        <Routes>
          <Route 
            path="/" 
            element={<ContactList 
            contacts = {searchTerm.length < 1 ?contacts : searchResults} 
            getContactId = {removeContactHandler}/>}
            term = {searchTerm}
            searchKeyword = {searchHandler}
          />
          <Route 
            path="/addcontact" 
            element={<AddContact 
            addContactHandler = {addContactHandler}/>}
          />
          <Route
              path="/contact/:id"
              element={<ContactDetail />}
          >
          </Route>
          <Route
            path="/editcontact/:id"
            element={
              <EditContact
                contacts={contacts}
                updateContactHandler={updateContactHandler}
              />
            }
          />

        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
