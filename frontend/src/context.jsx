import React,{createContext,useContext,useState} from 'react'; import axios from 'axios';
export const api=axios.create({baseURL:'http://localhost:8080/api'});
api.interceptors.request.use(c=>{const t=localStorage.getItem('token'); if(t) c.headers.Authorization='Bearer '+t; return c;});
const Ctx=createContext(); export const useAuth=()=>useContext(Ctx);
export function AuthProvider({children}){
  const [user,setUser]=useState(()=>JSON.parse(localStorage.getItem('user')||'null'));
  const login=d=>{localStorage.setItem('token',d.token);localStorage.setItem('user',JSON.stringify(d));setUser(d);};
  const logout=()=>{localStorage.removeItem('token');localStorage.removeItem('user');setUser(null);};
  return <Ctx.Provider value={{user,login,logout}}>{children}</Ctx.Provider>;
}
