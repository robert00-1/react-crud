import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");

  useEffect(() => {
    fetch(`http://localhost:5000/students/${id}`)   
      .then(res => res.json())                     
      .then(data => {
        setName(data.name);
        setEmail(data.email);
        setCourse(data.course);                    
      });
  }, [id]);

  function handleSubmit(e) {
    e.preventDefault();

    fetch(`http://localhost:5000/students/${id}`, {
      method: "PUT",                               
      headers: {                                  
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, email, course })
    }).then(() => navigate("/"));
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Edit Student</h2>

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        value={course}
        onChange={(e) => setCourse(e.target.value)}
      />

      <button type="submit">Update Student</button>
    </form>
  );
}


export default EditStudent;
