import React from "react";

function Modal({closeModal,openSign}) {
  return (
    <div onClick = {closeModal}className="fixed bg-black/50 min-h-screen z-10 w-screen flex justify-center items-center top-0 right-0">
      <div onClick = {(e)=>e.stopPropagation()} className="bg-white p-4">
        <div className="flex flex-col gap-4 max-w-[400px]">
          <h2 className="text-black text-xl font-bold">Welcome Back!</h2>
          <p className="text-black text-gray-700">
            Please Sign In to access your account and explore all the amazing
            features we have to offer.
          </p>
          <div className="flex flex-row gap-3 mt-3">
            <button
              onClick = {()=>{openSign();closeModal()}}
              className="bg-blue-500 hover:bg-blue-600 px-2 py-2 rounded text-white"
            >
              Sign In
            </button>
            <button
              className="bg-gray-300 hover:bg-gray-400 px-2 py-2 rounded text-white"
              onClick={closeModal}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Modal;
