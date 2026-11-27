"use client";
import { FormEvent, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
export default function Login(){
 const supabase=createClient(); const router=useRouter(); const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [error,setError]=useState(""); const [busy,setBusy]=useState(false);
 async function submit(e:FormEvent){e.preventDefault();setBusy(true);setError("");const {error}=await supabase.auth.signInWithPassword({email,password});setBusy(false);if(error){setError(error.message);return;}router.push("/admin");}
 return <main className="loginPage"><form className="loginCard" onSubmit={submit}><a className="brand dark" href="/">EL AHLEM<span>.</span></a><h1>Administration</h1><p>Connectez-vous pour gérer les produits.</p><label>Email<input type="email" required value={email} onChange={e=>setEmail(e.target.value)}/></label><label>Mot de passe<input type="password" required value={password} onChange={e=>setPassword(e.target.value)}/></label><button disabled={busy}>{busy?"Connexion...":"Se connecter"}</button>{error&&<p className="error">{error}</p>}</form></main>
}
