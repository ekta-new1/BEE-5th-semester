// Import Axios to send API requests
import axios from "axios";

// Import useState to store and update data in React
import { useState } from "react";

function App() {

  // State to store the list of users received from the API
  // Initially, the users list is empty
  const [users, setUsers] = useState([]);

  // State to store success or error messages
  const [message, setMessage] = useState("");

  // 1. GET API - Fetch Users
  async function getUsers() {

    try {

      // Send GET request to fetch all users from the API
      // await waits until the API sends a response
      const response = await axios.get(
        "https://jsonplaceholder.typicode.com/users"
      );

      // Print the received user data in the browser console
      console.log(response.data);

// response is a variable that stores the response returned by Axios.
// data is a property inside that response object.
// response.data accesses the actual data received from the API.      

      // Store the received users in React state
      // This will automatically update the UI
      setUsers(response.data);

      // Display success message
      setMessage("Users fetched successfully!");

    }
    catch (error) {

      // Print error in the browser console if request fails
      console.log(error);

      // Display error message on the webpage
      setMessage("Error fetching users");

    }

  }

  // 2. POST API - Add User
  async function addUser() {

    try {

      // Send POST request to add a new user
      // The second argument contains the user details
      const response = await axios.post( "https://jsonplaceholder.typicode.com/users",
        {
          name: "Rahul Sharma",
          email: "rahul@example.com"
        }
      );

      // Print the newly created user received from the API
      console.log(response.data);

      // Add the new user to the existing users list
      // ...users copies all existing users(spread operator)
      // response.data contains the newly added user
      setUsers([...users, response.data]);

      // Display success message
      setMessage("User added successfully!");

    }
    catch (error) {

      // Print error if the POST request fails
      console.log(error);

      // Display error message
      setMessage("Error adding user");

    }

  }

  // 3. PUT API - Update User
  async function updateUser() {

    try {

      // Send PUT request to update the user whose ID is 1
      // The second argument contains the updated user details
      const response = await axios.put(
        "https://jsonplaceholder.typicode.com/users/1",
        {
          name: "Sam",
          email: "sam@example.com"
        }
      );

      // Print updated user details received from the API
      console.log(response.data);

      // map() checks every user in the existing users list
      // If user ID is 1, replace it with updated data
      // Otherwise, keep the existing user unchanged
      setUsers( users.map(user =>
          user.id === 1 ? response.data : user
        )
      );

      // Display success message
      setMessage("User updated successfully!");

    }
    catch (error) {

      // Print error if the PUT request fails
      console.log(error);

      // Display error message
      setMessage("Error updating user");

    }

  }

  // 4. DELETE API - Delete User
  async function deleteUser() {

    try {

      // Send DELETE request to delete the user whose ID is 1
      await axios.delete(
        "https://jsonplaceholder.typicode.com/users/1"
      );

      // Print success message in browser console
      console.log("User deleted successfully");

      // filter() creates a new array without the user whose ID is 1. It checks every element of an array and creates a new array containing only the elements that satisfy a given condition.

      setUsers(users.filter(user => user.id !== 1));

      // Display success message
      setMessage("User deleted successfully!");

    }
    catch (error) {

      // Print error if the DELETE request fails
      console.log(error);

      // Display error message
      setMessage("Error deleting user");

    }

  }
  // JSX - Display Output in Browser
  return (

    <div>

      {/* Main heading */}
      <h1>Axios CRUD Operations</h1>


      {/* Button to execute GET API */}
      {/* When clicked, getUsers() function will execute */}
      <button onClick={getUsers}>
        GET Users
      </button>


      {/* Button to execute POST API */}
      <button onClick={addUser}>
        POST User
      </button>

      <button onClick={updateUser}>
        PUT User
      </button>

      <button onClick={deleteUser}>
        DELETE User
      </button>

      <h3>{message}</h3>

      <h2>User List</h2>


      {/* map() loops through the users array */}
      {/* It creates a separate div for every user */}
      {users.map(user => (

        // key helps React identify each user uniquely
        <div key={user.id}>

          {/* Display user ID */}
          <p>ID: {user.id}</p>

          {/* Display user name */}
          <p>Name: {user.name}</p>

          {/* Display user email */}
          <p>Email: {user.email}</p>

          <hr />

        </div>

      ))}

    </div>

  );

}

// Export App component so it can be used in main.jsx
export default App;
