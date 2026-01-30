import React,{useState} from "react";

export default function Voting({user}){
  const [selected,setSelected]=useState("");

  const vote=async()=>{
    if(!selected) return alert("Select Candidate");

    const res = await fetch("http://localhost:5000/vote",{
      method:"POST",
      headers:{ "Content-Type":"application/json" },
      body:JSON.stringify({
        aadhaar:user.aadhaar,
        candidate:selected
      })
    });
    const data = await res.json();

    alert(`Vote Submitted ✅ SMS sent to ${data.mobile}`);

    setTimeout(()=>{
      window.location.reload();
    },30000);
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center">
      {["Candidate A","Candidate B","Candidate C"].map(c=>(
        <label key={c}>
          <input type="radio" name="c"
            onChange={()=>setSelected(c)}/> {c}
        </label>
      ))}
      <button onClick={vote}
        className="bg-purple-600 text-white px-6 py-2 mt-4">
        Submit Vote
      </button>
    </div>
  );
}
