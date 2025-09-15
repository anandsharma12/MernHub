import { useState, useEffect } from "react";
import { useAuth } from "../store/auth";
import { toast } from "react-toastify";

export const AdminContacts = () => {
  const [contacts, setContacts] = useState([]);
  const { authorizationToken } = useAuth();

  const getUsersContacts = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/admin/contacts", {
        method: "GET",
        headers: {
          Authorization: authorizationToken,
        },
      });
      const data = await response.json();
      console.log("Fetched contacts:", data);
      if (response.ok) {
        setContacts(data.contacts || []); // Ensure array format
      } else {
        toast.error(data.message || "Failed to fetch contacts");
      }
    } catch (error) {
      console.log("error in getUsersContacts", error);
    }
  };

  const deleteContactById = async (id) => {
    try {
      const response = await fetch(
        `http://localhost:8080/api/admin/users/delete/contact/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: authorizationToken,
          },
        }
      );
      const data = await response.json();
      console.log("Delete response:", data);
      if (response.ok) {
        toast.success(data.message || "Contact deleted successfully");
        getUsersContacts(); // Refetch after delete
      } else {
        toast.error(data.message || "Failed to delete contact");
      }
    } catch (error) {
      console.log("error in deleteContactById functionality", error);
    }
  };

  useEffect(() => {
    getUsersContacts();
  }, []);

  return (
    <section className="admin-users-section">
      <div className="container">
        <h1>Admin Contacts Data</h1>
      </div>
      <div className="container admin-users">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Message</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {contacts.length === 0 ? (
              <tr>
                <td colSpan="4" style={{ textAlign: "center" }}>
                  No contacts found
                </td>
              </tr>
            ) : (
              contacts.map((contact, index) => (
                <tr key={index}>
                  <td>{contact.username}</td>
                  <td>{contact.email}</td>
                  <td>{contact.message}</td>
                  <td>
                    <button onClick={() => deleteContactById(contact._id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};
