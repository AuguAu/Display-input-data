import { useState } from 'react'
import './App.css'

function RegisterForm() {
  const genderOptions = [
    { label: "Male", value: "male" },
    { label: "Female", value: "female" },
    { label: "Others", value: "others" }
  ];

  const hobbyOptions = [
    { label: "Music", value: "music" },
    { label: "Movies", value: "movies" },
    { label: "Plastic Model", value: "plastic_model" }
  ];

  const roleOptions = [
    { label: "General staff", value: "general_staff" },
    { label: "Developer", value: "developer" },
    { label: "System Analyst", value: "system_analyst" }
  ];

  const [username, setUsername] = useState("");
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [gender, setGender] = useState("");
  const [hobbies, setHobbies] = useState([]);
  const [role, setRole] = useState("general_staff");

  
  function onHobbiesToggle(event) {
    const targetValue = event.target.value;
    const isChecked = event.target.checked;

    if (isChecked) {
      setHobbies((prev) => {
        return [...prev, targetValue];
      });
    } else {
      setHobbies((prev) => {
        return prev.filter((item) => {
          return item !== targetValue;
        });
      });
    }
  }

  return (
    <div style={{ padding: "20px", textAlign: "left", maxWidth: "600px"}}>
      <p>Username</p>
      <input type="text" onChange={(e) => setUsername(e.target.value)} />

      <p>Firstname</p>
      <input type="text" onChange={(e) => setFirstname(e.target.value)} />

      <p>Lastname</p>
      <input type="text" onChange={(e) => setLastname(e.target.value)} />

      <p>Gender</p>
      {genderOptions.map((item) => {
        return (
          <label key={item.value} style={{ marginRight: "10px" }}>
            <input 
              type="radio" 
              name="gender" 
              value={item.value} 
              onChange={(e) => setGender(e.target.value)} 
            /> {item.label}
          </label>
        );
      })}

      <p>Hobbies</p>
      {hobbyOptions.map((item) => {
        return (
          <label key={item.value} style={{ marginRight: "10px" }}>
            <input 
              type="checkbox" 
              value={item.value} 
              onChange={onHobbiesToggle} 
            /> {item.label}
          </label>
        );
      })}

      <p>Apply Role</p>
      <select value={role} onChange={(e) => setRole(e.target.value)}>
        {roleOptions.map((item) => {
          return (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          );
        })}
      </select>

      <hr />

        <p><strong>Username:</strong> {username}</p>
        <p><strong>Full Name:</strong> {firstname} {lastname}</p>
        <p><strong>Gender:</strong> {gender}</p>
        <p><strong>Hobbies:</strong> {hobbies.join(", ")}</p>
        <p><strong>Role:</strong> {role}</p>
    </div>
  );
}

function App() {
  return (
    <div className="App">
      <RegisterForm />
    </div>
  )
}

export default App