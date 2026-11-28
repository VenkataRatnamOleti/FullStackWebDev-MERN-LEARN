import { useState } from "react";

export default function Form() {
  let [formData, setFormData] = useState({
    fullName: "",
    userName: "",
    password: ""
  })

  let handleInputChange = (event) =>{
    setFormData((prevData) => {
        return {
            ...prevData,
            [event.target.name]: event.target.value
        }
    })
  }

  let submitHandler = (event) => {
    event.preventDefault();
    setFormData({
        fullName: "",
        userName: "",
        password: ""
    });
  }

  return (
    <form onSubmit={submitHandler}>
      <label htmlFor="fullName">Full Name: </label>
      <input
        type="text"
        placeholder="Enter Your Full Name"
        value={formData.fullName}
        onChange={handleInputChange}
        id="fullName"
        name="fullName"
      />
      <br />
      <br />
      <label htmlFor="userName">Username: </label>
      <input
        type="text"
        placeholder="Enter Your Username"
        value={formData.userName}
        onChange={handleInputChange}
        id="userName"
        name="userName"
      />
      <br />
      <br />
      <label htmlFor="password">Password: </label>
      <input
        type="password"
        placeholder="Enter Your Password"
        value={formData.password}
        onChange={handleInputChange}
        id="password"
        name="password"
      />
      <br />
      <br />
      <button>Submit</button>
    </form>
  );
}
