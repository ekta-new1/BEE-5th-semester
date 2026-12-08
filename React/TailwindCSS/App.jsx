
function App() {

  return (

    <div className="min-h-screen bg-gray-100 flex justify-center items-center">

      {/* Main student card */}
      <div className="bg-white w-80 p-6 rounded-xl shadow-lg text-center">

        {/* Student name */}
        <h1 className="text-2xl font-bold text-blue-600">
          Rahul Sharma
        </h1>

        {/* Student description */}
        <p className="text-gray-500 mt-2">
          Full Stack Developer Student
        </p>

        {/* Student status */}
        <p className="text-green-600 font-semibold mt-3">
          Active Student
        </p>

        {/* Student skills */}
        <p className="text-gray-700 mt-3">
          Learning React, Node.js and MongoDB.
        </p>

        {/* Profile button */}
        <button className="bg-blue-500 text-white px-5 py-2 rounded-lg mt-4 hover:bg-blue-700 transition">
          View Profile
        </button>

      </div>

    </div>

  );

}

export default App;
