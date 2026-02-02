import React, { useState } from 'react';
import { useNavigate, NavLink } from 'react-router-dom';
import api from '../services/api';


function Login(){
    const [ email, setEmail] = useState('');
    const [ password, setPassword] = useState('');
    const [ error, setError] = useState('');
    const [isloading, setLoading ]= useState(false);
    const navigate = useNavigate();

    const handleSubmit =  async (e) => {
        e.preventDefault();
        setError('');
        
        try{
            if(!email || !password){
                setError('Email and Password are required');
                return;
            }

            const result = await api.post("/auth/login",{email, password});
            if(result.status === 200 && result.data.issuccess){
                const token = result.data.data;
                localStorage.setItem('authToken', token);
                navigate("/dashboard");                
            }else{
                setError("Invalid Credentials");
                return;
            }          

        }catch(e){
            setError(e.message);
        }


    }


    return (
        <div className='form-container'>
            <h1>Login Here</h1>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder='Enter your email' 
                onChange={(e)=>setEmail(e.target.value)} value={email} />
                <input type="password"  placeholder='Enter your password'
                onChange={(e)=>setPassword(e.target.value)} value={password}/>
                <button type="submit">{isloading ? 'Login.....':'Login'}</button>
            </form>
            {error && <p>{error}</p>}
            <br />
            <p>dont have an account? <NavLink to="/register">Register Now</NavLink></p>
        </div>
    );

}
export default Login;   