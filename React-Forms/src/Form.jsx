import { useState } from "react";

export default function Form() {
  let [fullName, setFullName] = useState("");
  let [userName, setUserName] = useState("");

  let handleNameChange = (event) => {
    setFullName(event.target.value);
  };

  let handleUserName = (event) => {
    setUserName(event.target.value);
  }

  return (
    <form>
      <label htmlFor="fullName">Full Name: </label>
      <input
        type="text"
        placeholder="Enter Your Full Name"
        value={fullName}
        onChange={handleNameChange}
        id="fullName"
      />
      <br />
      <br />
      <label htmlFor="username">Username: </label>
      <input
        type="text"
        placeholder="Enter Your Username"
        value={userName}
        onChange={handleUserName}
        id="username"
      />
      <br />
      <br />
      <button>Submit</button>
    </form>
  );
}
