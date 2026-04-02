import "./App.css";
import axios from "axios";
import { useEffect, useState } from "react";
import { FilePenLine, Search, Trash2 } from 'lucide-react';

function App() {
  const [users, setUsers] = useState([]);
  const [filterUsers, setFilterUsers] = useState([]);
  const [isModelOpen, SetIsModelOpen] = useState(false);
  const [addUser, setAddUser] = useState({name:" ", age: " ", city: " "})

  const getUsers = async () => {
    await axios.get("http://localhost:3000/users").then((res) => {
      setUsers(res.data);
      setFilterUsers(res.data);
    });
  };

  const handleSearch = (e) => {
    const searchText = e.target.value.toLowerCase();
    const filterUsers = users.filter((user) => 
      user.name.toLowerCase().includes(searchText) || user.city.toLowerCase().includes(searchText));
    setFilterUsers(filterUsers);
  }

  useEffect(() => {
    getUsers();
  }, []);

 const handleDelete = async (id) => {
  const isConfirm = window.confirm("You want to delete this user?");
  
  if (isConfirm) {
    try {
      const res = await axios.delete(`http://localhost:3000/users/${id}`);
      setUsers(res.data);
      setFilterUsers(res.data);
    } catch (error) {
      console.error("Delete failed", error);
    }
  }
};

const closeModel = () => {
    SetIsModelOpen(false);
    getUsers();
  }


const handleAddUser = ()=>{
   setAddUser({name:" ", age: " ", city: " "});
   SetIsModelOpen(true);
}

const handleData = (e) => {
  setAddUser({...addUser, [e.target.name]: e.target.value})
}

const handleSubmit = async (e) => {
   e.preventDefault();
   if(addUser.id) {
    await axios.patch(`http://localhost:3000/users/${addUser.id}`, addUser).then((res)=>{
    console.log(res);
   })
   }else{
   await axios.post("http://localhost:3000/users", addUser).then((res)=>{
    console.log(res);
   })
  }
  closeModel();
  setAddUser({name:" ", age: " ", city: " "});
}

const handleUpdate = (user) => {
  setAddUser(user);
  SetIsModelOpen(true);
}

  return (
    <>
      <div className="container">
        <div className="hero">
          <h1>Crud Operation</h1>
          <div className="search">
            <div className="search-input">
              <Search />
               <input type="text" placeholder="Search here" onChange={handleSearch} />
            </div>
            <button onClick={handleAddUser}>Add User</button>
          </div>
          <div className="table">
            <table className="table-container">
              <thead>
                <tr>
                  <th>S.No.</th>
                  <th>Name</th>
                  <th>Age</th>
                  <th>City</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filterUsers &&
                  filterUsers.map((user, index) => {
                    return (
                      <tr key={user.id}>
                        <td>{index + 1}</td>
                        <td>{user.name}</td>
                        <td>{user.age}</td>
                        <td>{user.city}</td>
                        <td>
                          <div className="action">
                            <FilePenLine className="edit" onClick={() => {handleUpdate(user)}}/>
                            <Trash2 className="delete" onClick={()=>{handleDelete(user.id)}}/>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
            {isModelOpen && (
              <div className="model">
                <div className="model-content">
                  <span className="close" onClick={closeModel}>&times;</span>
                    <h2>{addUser.id ? "Update Record" : "Add Record"}</h2>
                    <div className="input-group">
                      <label htmlFor="name">Name</label>
                      <input type="text" name="name" id="name" value={addUser.name} onChange={handleData}/>
                    </div>
                    <div className="input-group">
                      <label htmlFor="age">Age</label>
                      <input type="number" name="age" id="age" value={addUser.age} onChange={handleData}/>
                    </div>
                    <div className="input-group">
                      <label htmlFor="city">City</label>
                      <input type="text" name="city" id="city" value={addUser.city} onChange={handleData}/>
                    </div>
                    <button onClick={handleSubmit}>{addUser.id ? "Update User" : "Add User"}</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;