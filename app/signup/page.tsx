"use client";


import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [msg, setMsg] = useState("");
  const router = useRouter();

  const handleSubmit = async (e : React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const res = await fetch("/api/auth/signup", {
      method: "POST",
      body: JSON.stringify(form),
    });
    

    const data = await res.json();
     if (data.token) {
      localStorage.setItem("token", data.token);
    }
    setMsg(data.message);
    if(data.success){
        router.push('/');

    }
  };

  return (
    <div className="flex h-screen justify-center items-center">
      <form onSubmit={handleSubmit} className="p-6 bg-white shadow rounded space-y-4">
        <h2 className="text-xl font-bold">Signup</h2>

        <input placeholder="Name" onChange={(e)=>setForm({...form, name:e.target.value})} className="input" />
        <input placeholder="Email" onChange={(e)=>setForm({...form, email:e.target.value})} className="input" />
        <input type="password" placeholder="Password" onChange={(e)=>setForm({...form, password:e.target.value})} className="input" />

        <button className="bg-yellow-500 text-white w-full py-2">Signup</button>
        <p>{msg}</p>
         <h1>Did you hava any account ? <Link href='/login' className="text-2xl text-blue-400">Login</Link></h1>
      </form>
    </div>
  );
}