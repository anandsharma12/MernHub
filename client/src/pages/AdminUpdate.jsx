import React, { useEffect, useState } from "react";
import { useAuth } from "../store/auth";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
const AdminUpdate = () => {
  const [data, setData] = useState({
    username: "",
    email: "",
    phone: "",
  });

  const params = useParams();
  console.log("params single user", params);
  const { authorizationToken } = useAuth();

  const getSingleUserData = async () => {
    try {
      const res = await fetch(
        `http://localhost:8080/api/admin/users/${params.id}`,
        {
          method: "GET",
          headers: {
            Authorization: authorizationToken,
          },
        }
      );
      const data = await res.json();
      if (res.ok) {
        setData(data);
      } else {
        console.log(res.error);
      }
    } catch (error) {
      console.log("error in getSingleUserData", error);
    }
  };

  useEffect(() => {
    getSingleUserData();
  }, []);

  const handleChange = (e) => {
    let name = e.target.name;
    let value = e.target.value;
    setData({
      ...data,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(
        `http://localhost:8080/api/admin/users/update/${params.id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: authorizationToken,
          },
          body: JSON.stringify(data),
        }
      );
      if (res.ok) {
        toast.success("updated successfully");
      } else {
        toast.error("Not updated!");
      }
    } catch (error) {
      console.log("handleSubmit error", error);
    }
  };

  return (
    <div className="admin-update-container">
      <h2>Admin Update</h2>
      <form onSubmit={handleSubmit} className="admin-update-form">
        <div className="form-group">
          <label>Username</label>
          <input
            type="text"
            name="username"
            value={data.username}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={data.email}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Phone No</label>
          <input
            type="tel"
            name="phone"
            value={data.phone}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit" className="btn-update">
          Update
        </button>
      </form>
    </div>
  );
};

export default AdminUpdate;
