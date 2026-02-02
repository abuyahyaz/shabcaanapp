import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';


function Register(){
    const [ name, setName] = useState('');
    const [ email, setEmail] = useState('');
    const [ password, setPassword] = useState('');
    const [ error, setError] = useState('');
    const [isloading, setLoading ]= useState(false);
    const navigate = useNavigate();

    const handleSubmit =  async (e) => {
        e.preventDefault();
        setError('');
        
        try{
            if(!name || !email || !password){
                setError('Name, Email and Password are required');
                return;
            }

            const result = await api.post("/auth/register",{name, email, password});
            console.log(result);
            if(result.status === 200 && result.data.issuccess){          
                navigate("/login");                
            }else{
                setError(result.data.message);
                return;
            }          

        }catch(e){
            setError(e.message);
        }


    }


    return (
        <div className='form-container'>
            <h1>Register Here</h1>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder='Enter your name'  onChange={(e)=>setName(e.target.value)} value={name} />
                <input type="text" placeholder='Enter your email'  onChange={(e)=>setEmail(e.target.value)} value={email} />
                <input type="password"  placeholder='Enter your password'  onChange={(e)=>setPassword(e.target.value)} value={password}/>
                <button type="submit">{isloading ? 'sending wait.....':'Register'}</button>
            </form>
            {error && <p>{error}</p>}
        </div>
    );

}
export default Register;   