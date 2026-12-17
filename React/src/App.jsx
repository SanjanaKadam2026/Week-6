// import UseEffectExample from "./UseEffectExample";

// function App() {
//   return (
//     <div>
//       <UseEffectExample />
//     </div>
//   );
// }

// export default App;




// import { useState, useEffect } from "react";
// import "./index.css";

// function App() {
//   const [students, setStudents] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     fetch("http://localhost:3000/students")
//       .then((response) => {
//         if (!response.ok) {
//           throw new Error("Failed to fetch students");
//         }
//         return response.json();
//       })
//       .then((data) => {
//         setStudents(data);
//         setLoading(false);
//       })
//       .catch(() => {
//         setError("Unable to load students. Check JSON Server.");
//         setLoading(false);
//       });
//   }, []);

//   return (
//     <div className="container">
//       <h1>Student Management</h1>

//       {loading && <p>Loading students...</p>}

//       {error && <p className="error">{error}</p>}

//       {!loading && !error && (
//         <div className="student-list">
//           {students.map((student) => (
//             <div className="student-card" key={student.id}>
//               <h2>{student.name}</h2>
//               <p>Course: {student.course}</p>
//               <p>ID: {student.id}</p>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

// export default App;



// import { useState, useEffect } from "react";
// import "./index.css";

// function App() {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     fetch("https://jsonplaceholder.typicode.com/users")
//       .then((response) => {
//         if (!response.ok) {
//           throw new Error("Failed to fetch data");
//         }
//         return response.json();
//       })
//       .then((data) => {
//         setUsers(data);
//         setLoading(false);
//       })
//       .catch((error) => {
//         setError(error.message);
//         setLoading(false);
//       });
//   }, []);

//   return (
//     <div className="container">
//       <h1>Fetch API - User Details</h1>

//       {loading && <p>Loading users...</p>}

//       {error && <p className="error">{error}</p>}

//       <div className="user-list">
//         {users.map((user) => (
//           <div className="user-card" key={user.id}>
//             <h2>{user.name}</h2>
//             <p><strong>Email:</strong> {user.email}</p>
//             <p><strong>Username:</strong> {user.username}</p>
//             <p><strong>City:</strong> {user.address.city}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default App;



// import { useState, useEffect } from "react";
// import "./index.css";

// function App() {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     fetch("https://jsonplaceholder.typicode.com/users")
//       .then((response) => {
//         if (!response.ok) {
//           throw new Error("Failed to fetch data");
//         }
//         return response.json();
//       })
//       .then((data) => {
//         setUsers(data);
//         setLoading(false);
//       })
//       .catch((error) => {
//         setError(error.message);
//         setLoading(false);
//       });
//   }, []);

//   return (
//     <div className="container">
//       <h1>Fetch API - User Details</h1>

//       {loading && <p>Loading users...</p>}

//       {error && <p className="error">{error}</p>}

//       <div className="user-list">
//         {users.map((user) => (
//           <div className="user-card" key={user.id}>
//             <h2>{user.name}</h2>
//             <p><strong>Email:</strong> {user.email}</p>
//             <p><strong>Username:</strong> {user.username}</p>
//             <p><strong>City:</strong> {user.address.city}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default App;



// import { useState, useEffect } from "react";
// import "./index.css";

// function App() {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [search, setSearch] = useState("");

//   async function fetchUsers() {
//     // TODO 1: Set loading to true and clear the old error.

//     try {
//       // TODO 2: Fetch data from this API:
//       // https://jsonplaceholder.typicode.com/users

//       // TODO 3: Check response.ok.

//       // TODO 4: Convert the response to JSON.

//       // TODO 5: Store the data in users state.

//     } catch (err) {
//       // TODO 6: Set a useful error message.
//     } finally {
//       // TODO 7: Set loading to false.
//     }
//   }

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   // TODO 8: Filter users by name using search.

//   return (
//     <div className="container">
//       <h1>User Directory</h1>

//       <input
//         type="text"
//         placeholder="Search users by name..."
//         value={search}
//         onChange={(event) => setSearch(event.target.value)}
//       />

//       <button onClick={fetchUsers}>Refresh Users</button>

//       {loading && <p>Loading users...</p>}

//       {error && <p className="error">{error}</p>}

//       {!loading && !error && (
//         <div className="user-list">
//           {/* TODO 9: Display filtered users with map().
//               Show name, email and city.
//               Remember to add a unique key. */}
//         </div>
//       )}
//     </div>
//   );
// }

// export default App;


// import { Routes, Route, Link } from "react-router-dom";
// import Home from "./Home";
// import About from "./About";
// import Contact from "./Contact";

// function App() {
//   return (
//     <div>
//       <nav className="navbar">
//         <Link to="/">Home</Link>
//         <Link to="/about">About</Link>
//         <Link to="/contact">Contact</Link>
//       </nav>

//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/contact" element={<Contact />} />
//       </Routes>
//     </div>
//   );
// }

// export default App;

// import { Routes, Route, NavLink } from "react-router-dom";
// import UseNavigate from "./hooks/UseNavigate";
// import UseParams from "./hooks/UseParams";
// import UseLocation from "./hooks/UseLocation";
// import UseSearchParams from "./hooks/UseSearchParams";

// function App() {
//   return (
//     <div>
//       <nav className="navbar">
//         <NavLink to="/">Navigate</NavLink>
//         <NavLink to="/user/101">Params</NavLink>
//         <NavLink to="/location">Location</NavLink>
//         <NavLink to="/search">Search Params</NavLink>
//       </nav>

//       <Routes>
//         <Route path="/" element={<UseNavigate />} />
//         <Route path="/user/:id" element={<UseParams />} />
//         <Route path="/location" element={<UseLocation />} />
//         <Route path="/search" element={<UseSearchParams />} />
//       </Routes>
//     </div>
//   );
// }

// export default App;

// function Navbar() {
//   return (
//     <nav className="navbar">
//       <h2>My Website</h2>
//       <div className="nav-links">
//         <a href="#home">Home</a>
//         <a href="#about">About</a>
//         <a href="#contact">Contact</a>
//       </div>
//     </nav>
//   );
// }

// function FlexCard({ title, description }) {
//   return (
//     <div className="card">
//       <h3>{title}</h3>
//       <p>{description}</p>
//       <button>Learn More</button>
//     </div>
//   );
// }

// function App() {
//   return (
//     <div>
//       <Navbar />

//       <main className="container">
//         <h1>Flexbox Components</h1>

//         <h2>1. Flex Row</h2>
//         <div className="flex-row">
//           <FlexCard
//             title="HTML"
//             description="Learn website structure."
//           />
//           <FlexCard
//             title="CSS"
//             description="Learn website styling."
//           />
//           <FlexCard
//             title="React"
//             description="Build reusable components."
//           />
//         </div>

//         <h2>2. Flex Column</h2>
//         <div className="flex-column">
//           <div className="item">Item One</div>
//           <div className="item">Item Two</div>
//           <div className="item">Item Three</div>
//         </div>

//         <h2>3. Center Alignment</h2>
//         <div className="flex-center">
//           <div className="center-box">Centered Content</div>
//         </div>
//       </main>
//     </div>
//   );
// }

// export default App;


// import { useState, useEffect } from "react";
// import axios from "axios";
// import "./index.css";

// function App() {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   async function fetchUsers() {
//     try {
//       setLoading(true);
//       setError("");

//       const response = await axios.get(
//         "https://jsonplaceholder.typicode.com/users"
//       );

//       setUsers(response.data);
//     } catch (err) {
//       setError("Failed to fetch users. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   }

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   return (
//     <div className="container">
//       <h1>Axios API Requests</h1>
//       <p>Users fetched from a public API</p>

//       <button onClick={fetchUsers} disabled={loading}>
//         {loading ? "Loading..." : "Refresh Users"}
//       </button>

//       {loading && <p>Loading users...</p>}
//       {error && <p className="error">{error}</p>}

//       {!loading && !error && (
//         <div className="user-list">
//           {users.map((user) => (
//             <div className="user-card" key={user.id}>
//               <h2>{user.name}</h2>
//               <p><strong>Email:</strong> {user.email}</p>
//               <p><strong>City:</strong> {user.address.city}</p>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

// export default App;


// import useWindowSize from "./useWindowSize";
// import "./index.css";

// function App() {
//   const { width, height } = useWindowSize();

//   let deviceType = "Desktop";

//   if (width < 768) {
//     deviceType = "Mobile";
//   } else if (width < 1024) {
//     deviceType = "Tablet";
//   }

//   return (
//     <div className="container">
//       <h1>useWindowSize Hook</h1>

//       <div className="card">
//         <h2>Window Dimensions</h2>
//         <p>
//           <strong>Width:</strong> {width}px
//         </p>
//         <p>
//           <strong>Height:</strong> {height}px
//         </p>
//       </div>

//       <div className="card">
//         <h2>Screen Type</h2>
//         <p className="device">{deviceType}</p>
//         <p>Resize your browser to see the changes.</p>
//       </div>
//     </div>
//   );
// }

// export default App;


// import useAxiosFetch from "./useAxiosFetch";
// import "./index.css";

// function App() {
//   const {
//     data: users,
//     loading,
//     error,
//   } = useAxiosFetch(
//     "https://jsonplaceholder.typicode.com/users"
//   );

//   return (
//     <div className="container">
//       <h1>useAxiosFetch Hook</h1>
//       <p>Users fetched using Axios</p>

//       {loading && <p className="message">Loading users...</p>}

//       {error && <p className="error">{error}</p>}

//       {users && !loading && !error && (
//         <div className="user-list">
//           {users.map((user) => (
//             <div className="user-card" key={user.id}>
//               <h2>{user.name}</h2>
//               <p>
//                 <strong>Email:</strong> {user.email}
//               </p>
//               <p>
//                 <strong>City:</strong> {user.address.city}
//               </p>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

// export default App;


// import Navbar from "./components/Navbar";
// import Profile from "./components/Profile";
// import "./index.css";

// function App() {
//   return (
//     <div>
//       <Navbar />
//       <main className="container">
//         <Profile />
//       </main>
//     </div>
//   );
// }

// export default App;

import { useStoreState, useStoreActions } from "easy-peasy";

function App() {
  const count = useStoreState((state) => state.count);

  const increment = useStoreActions((actions) => actions.increment);
  const decrement = useStoreActions((actions) => actions.decrement);
  const reset = useStoreActions((actions) => actions.reset);

  return (
    <div className="container">
      <h1>Easy Peasy Redux</h1>
      <h2>Counter App</h2>

      <p className="count">{count}</p>

      <div className="buttons">
        <button onClick={increment}>Increment +</button>
        <button onClick={decrement}>Decrement -</button>
        <button onClick={reset}>Reset</button>
      </div>
    </div>
  );
}

export default App;