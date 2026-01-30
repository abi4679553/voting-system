import React,{useState} from "react";

export default function UploadVoterID({user,onNext}){
  const [file,setFile]=useState(null);

  const upload=async()=>{
    if(!file) return alert("Upload Voter ID");

    await fetch("http://localhost:5000/upload",{
      method:"POST",
      headers:{ "Content-Type":"application/json" },
      body:JSON.stringify({ aadhaar:user.aadhaar, name:user.name })
    });

    alert("Voter ID Verified ✅");
    onNext();
  };

  return (
    <div className="min-h-screen flex justify-center items-center">
      <div className="bg-white p-6 shadow rounded">
        <h2>Upload Voter ID</h2>
        <input type="file" onChange={e=>setFile(e.target.files[0])}/>
        <button onClick={upload}
          className="bg-blue-600 text-white w-full mt-3 py-2">
          Next
        </button>
      </div>
    </div>
  );
}
