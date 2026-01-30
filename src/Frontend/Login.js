import React,{useState} from "react";

export default function Login({setUser,onNext}){
  const [form,setForm]=useState({
    name:"",aadhaar:"",state:"",district:"",ward:""
  });

  const handleLogin=async()=>{
    for(let k in form) if(!form[k]) return alert("Fill all fields");

    const res = await fetch("http://localhost:5000/login",{
      method:"POST",
      headers:{ "Content-Type":"application/json" },
      body:JSON.stringify({ aadhaar:form.aadhaar })
    });
    const data = await res.json();
    if(!data.status) return alert("Already Voted ❌");

    setUser(form);
    onNext();
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="p-6 bg-white shadow rounded w-80">
        <h2 className="text-xl mb-3">Login</h2>
        {Object.keys(form).map(f=>(
          <input key={f} placeholder={f}
            className="border p-2 w-full mb-2"
            onChange={e=>setForm({...form,[f]:e.target.value})}/>
        ))}
        <button onClick={handleLogin}
          className="bg-pink-600 text-white w-full py-2">
          Next
        </button>
      </div>
    </div>
  );
}
