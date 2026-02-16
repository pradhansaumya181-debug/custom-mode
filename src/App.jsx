import { useState } from "react";

function App() {


  const [showModal, setShowModal] = useState(false);

  return (


    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-green-500 via-blue-500 to-pink-500 p-4">


      <button

        onClick={() => setShowModal(true)}


        className="bg-white text-purple-600 font-semibold px-6 py-3 rounded-xl shadow-lg hover:scale-105 transition duration-300"
      >
        Open Modal 🚀
      </button>



      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50">

          {/*  Dark Background Overlay */}
          <div
            className="absolute inset-0 bg-black/50"
            // Background pe click karne se modal close ho jayega
            onClick={() => setShowModal(false)}
          ></div>


          {/*  Actual Modal Box */}
          <div className="relative bg-white w-full max-w-md mx-4 rounded-2xl shadow-2xl p-6 animate-scaleUp">

            {/*  Close (X) Button */}
            <button
              //  Is button se bhi modal close hoga
              onClick={() => setShowModal(false)}
              className="absolute top-3 right-4 text-gray-400 hover:text-red-500 text-xl"
            >
              ✖
            </button>


            {/*  Modal Heading */}
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Welcome Fresher 🎉
            </h2>


            {/*  Modal Description */}
            <p className="text-gray-600 mb-6">
              Ye ek beautifully designed, smooth aur responsive custom modal component hai jo React aur Tailwind CSS ki power se build kiya gaya hai.

            </p>


            {/*  Bottom Action Button */}
            <button
              //  Click karne se modal band hoga
              onClick={() => setShowModal(false)}
              className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition"
            >
              Got It 👍
            </button>

          </div>
        </div>
      )}
    </div>
  );
}


export default App;
