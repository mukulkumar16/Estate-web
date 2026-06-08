"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState("");
  const router = useRouter();

  const handleSubmit = async (e : React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const res = await fetch("/api/auth/login", {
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
        <h2 className="text-xl font-bold">Login</h2>

        <input placeholder="Email" onChange={(e)=>setForm({...form, email:e.target.value})} className="input" />
        <input type="password" placeholder="Password" onChange={(e)=>setForm({...form, password:e.target.value})} className="input" />

        <button className="bg-yellow-500 text-white w-full py-2">Login</button>
        <p>{msg}</p>
      <h1>Don't hava any account ? <Link href='/signup' className="text-2xl text-blue-400">Signup</Link></h1>
      </form>
    </div>
  );
}