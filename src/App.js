
import React, { useState } from "react";
import "./App.css";
import Counter from "./components/Counter";

function App() {

  // Contact list
  const contacts = [
    { id: 1, name: "Ali Ahmed", email: "ali@gmail.com" },
    { id: 2, name: "Hamza Khan", email: "hamza@gmail.com" },
    { id: 3, name: "Hassan Ali", email: "hassan@gmail.com" },
    { id: 4, name: "Ahmed Raza", email: "ahmed@gmail.com" },
    { id: 5, name: "Usman Malik", email: "usman@gmail.com" }
  ];

  const [selectedContact, setSelectedContact] = useState(null);
  const [message, setMessage] = useState("");

  // Signup button
  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("Account created successfully!");
  };

  return (
    <div className="app">

      {/* Task 1: Contact Sidebar */}
      <div className="sidebar">
        <h2>My Contacts</h2>
        <p className="sidebar-text">Select a contact</p>

        {contacts.map((contact) => (
          <div
            key={contact.id}
            className={`contact ${
              selectedContact?.id === contact.id ? "active" : ""
            }`}
            onClick={() => setSelectedContact(contact)}
          >
            <div className="avatar">
              {contact.name.charAt(0)}
            </div>

            <div>
              <h4>{contact.name}</h4>
              <small>{contact.email}</small>
            </div>
          </div>
        ))}

        {selectedContact && (
          <div className="contact-details">
            <h3>Contact Details</h3>
            <p><strong>Name:</strong> {selectedContact.name}</p>
            <p><strong>Email:</strong> {selectedContact.email}</p>
          </div>
        )}
      </div>

      {/* Signup Form */}
      <div className="main-content">
        <div className="signup-card">

          <h1>Create Account</h1>
          <p className="subtitle">Sign up to get started</p>

          <form onSubmit={handleSubmit}>

            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              required
            />

            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              minLength="6"
              required
            />

            <button type="submit">
              Sign Up
            </button>

          </form>

          {message && (
            <div className="success-message">
              {message}
            </div>
          )}

        </div>
      </div>

      {/* Task 2: Counter Component */}
      <div className="counter-section">
        <Counter />
      </div>

    </div>
  );
}

export default App;