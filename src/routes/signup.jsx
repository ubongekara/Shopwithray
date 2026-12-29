import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Lock, Mail, User } from "lucide-react";
import { apiRequest, notifyAuthChanged } from "../api";

export default function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const handleChange = (event) => setForm(current => ({ ...current, [event.target.name]: event.target.value }));
  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const result = await apiRequest("/auth/signup", { method: "POST", body: JSON.stringify(form) });
      localStorage.setItem("ray_token", result.token);
      localStorage.setItem("ray_user", JSON.stringify(result.user));
      notifyAuthChanged();
      window.location.assign("/");
    } catch (requestError) { setError(requestError.message); }
    finally { setLoading(false); }
  };
  return <main className="min-h-[85vh] flex items-center justify-center bg-white px-4 py-16">
    <div className="w-full max-w-md bg-white border border-gray-200 p-8 sm:p-10 shadow-sm">
      <div className="text-center mb-8"><span className="text-[11px] font-bold uppercase tracking-widest text-[#3d1f00]">Join RAY</span><h1 className="font-head text-2xl sm:text-3xl font-extrabold uppercase tracking-wider text-black mt-1">Create Your Account</h1><p className="font-body text-xs text-gray-500 mt-2 tracking-wide">Save your details and keep up with your orders.</p></div>
      <form onSubmit={handleSubmit} className="space-y-5">
        {error && <p role="alert" className="text-xs font-semibold text-red-600">{error}</p>}
        {[['name','Full Name','text',User],['email','Email Address','email',Mail],['password','Password','password',Lock]].map(([name,label,type,Icon]) => <div key={name} className="space-y-1.5"><label htmlFor={name} className="block text-xs font-bold uppercase tracking-wider text-black">{label} <span className="text-[#3d1f00]">*</span></label><div className="relative"><input id={name} name={name} type={type} required minLength={name === 'password' ? 8 : undefined} value={form[name]} onChange={handleChange} placeholder={name === 'email' ? 'you@example.com' : ''} className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 text-black text-xs font-medium placeholder:text-gray-400 focus:outline-none focus:bg-white focus:border-black transition-all duration-200"/><Icon className="absolute left-3 top-3.5 size-4 text-gray-400"/></div></div>)}
        <button disabled={loading} className="mt-6 cursor-pointer w-full flex items-center justify-center gap-2 bg-black text-white font-bold py-3.5 px-4 hover:bg-[#3d1f00] active:scale-[0.98] transition-all duration-300 uppercase text-xs tracking-wider shadow-sm">{loading ? 'Creating Account...' : 'Create Account'} <ArrowRight className="size-4"/></button>
      </form>
      <div className="mt-8 pt-6 border-t border-gray-100 text-center"><p className="text-xs text-gray-500 font-medium">Already have an account? <Link to="/login" className="font-bold text-black hover:text-[#3d1f00] uppercase tracking-wider underline ml-1">Sign In</Link></p></div>
    </div>
  </main>;
}
