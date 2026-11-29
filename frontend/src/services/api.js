import axios from "axios";
const api=axios.create({baseURL:"https://jmd-qwpb.onrender.com/api"});
api.interceptors.request.use(c=>{const t=localStorage.getItem("electrohub_token");
                                 if(t)c.headers.Authorization=`Bearer ${t}`;return c;});
export default api;
