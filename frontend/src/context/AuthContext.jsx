import { createContext, useEffect, useMemo, useState } from "react";
// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext(null);
const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
export function AuthProvider({ children }) {
 const [token,setToken]=useState(()=>sessionStorage.getItem("token"));
 const [user,setUser]=useState(()=>{try{return JSON.parse(sessionStorage.getItem("user"))}catch{return null}});
 useEffect(()=>{token?sessionStorage.setItem("token",token):sessionStorage.removeItem("token")},[token]);
 const request=async(path,options={})=>{const response=await fetch(`${API}${path}`,{...options,headers:{"Content-Type":"application/json",...(token?{Authorization:`Bearer ${token}`}:{ }),...options.headers}});const data=response.status===204?null:await response.json().catch(()=>({message:"Unexpected server response"}));if(!response.ok)throw new Error(data?.message||data?.error||`Request failed (${response.status})`);return data};
 const authenticate=async(path,credentials)=>{const data=await request(`/auth/${path}`,{method:"POST",body:JSON.stringify(credentials)});if(!data.token)throw new Error("Account created. Please sign in.");setToken(data.token);setUser(data.user||null);sessionStorage.setItem("user",JSON.stringify(data.user||null));};
 const login=(email,password)=>authenticate("login",{email,password});
 const register=(name,email,password)=>authenticate("register",{name,email,password});
 const logout=()=>{setToken(null);setUser(null);sessionStorage.removeItem("user")};
 const value=useMemo(()=>({token,user,login,register,logout,isAuthenticated:Boolean(token),request}),[token,user,login,register,request]);
 return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
