import React from "react";

export default function FaceScan({user,onNext}){
  const verify=async()=>{
    const res = await fetch("http://localhost:5000/face-verify",{method:"POST"});
    const data = await res.json();
    if(!data.matched) return alert("Face Not Matched ❌");
    alert("Face Matched ✅");
    onNext();
  };

  return (
    <div className="min-h-screen flex justify-center items-center">
      <button onClick={verify}
        className="bg-green-600 text-white px-6 py-3">
        Scan Face
      </button>
    </div>
  );
}
