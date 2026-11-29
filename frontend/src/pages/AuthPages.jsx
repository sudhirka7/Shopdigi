import{useState}from"react";
import{Link,useNavigate}from"react-router-dom";
import{useAuth}from"../context/AuthContext";
export function Login(){
  const{login}=useAuth(),go=useNavigate(),[email,E]=useState(""),[password,P]=useState(""),[error,S]=useState("");
  const submit=async e=>{e.preventDefault();
                         try{const u=await login(email,password);go(u.role==="admin"?"/admin":"/");}
                         catch(x){S(x.response?.data?.message||"Login failed");}
                        };
  return <AuthBox title="Welcome back" submit={submit} error={error} footer={<>New customer? <Link className="font-bold text-blue-600" to="/register">Create account</Link></>}>
    <label className="mt-5 block text-sm font-semibold">Email</label>
    <input required type="email" value={email} onChange={e=>E(e.target.value)} className="mt-2 w-full rounded-xl border p-3"/>
    <label className="mt-4 block text-sm font-semibold">Password</label>
    <input required type="password" value={password} onChange={e=>P(e.target.value)} className="mt-2 w-full rounded-xl border p-3"/>
  </AuthBox>}function AuthBox({title,submit,error,footer,children}){return <div className="container-page grid min-h-[70vh] place-items-center py-12">
    <form onSubmit={submit} className="w-full max-w-md rounded-2xl border bg-white p-8 shadow-sm">
      <h1 className="text-2xl font-extrabold">{title}</h1>{children}{error&&<p className="mt-3 text-sm text-red-600">{error}</p>}
      <button className="mt-6 w-full rounded-xl bg-blue-600 p-3 font-bold text-white">Continue</button><p className="mt-5 text-center text-sm text-slate-500">{footer}</p></form></div>}
export function Register(){
  const{register}=useAuth(),go=useNavigate(),[f,F]=useState({name:"",email:"",password:""}),[error,S]=useState("");const submit=async e=>{e.preventDefault();try{await register(f.name,f.email,f.password);go("/");}catch(x){S(x.response?.data?.message||"Registration failed");}};return <AuthBox title="Create your account" submit={submit} error={error} footer={<>Already registered? <Link className="font-bold text-blue-600" to="/login">Sign in</Link></>}>{[["name","Full name","text"],["email","Email address","email"],["password","Password (8+ characters)","password"]].map(([k,l,t])=><label key={k} className="mt-4 block text-sm font-semibold">{l}<input required minLength={k==="password"?8:undefined} type={t} value={f[k]} onChange={e=>F({...f,[k]:e.target.value})} className="mt-2 w-full rounded-xl border p-3"/></label>)}</AuthBox>}
