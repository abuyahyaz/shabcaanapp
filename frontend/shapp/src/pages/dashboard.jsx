import React, { useState, useEffect } from 'react';
import api from '../services/api';


function Dashboard(){
    const [list, setList] = useState([]);


    useEffect(()=>{
        loadData();
    },[]);

    const loadData = async () => {
        var users = await api.get("/users/list");
        console.log([...users.data.data]);
        setList(users.data.data);
        console.log(list);
    }
    


    return (
        <div>
            <table>
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        list.map((item)=>(
                            <tr key={item._id}>
                                <td>{item.name}</td>
                                <td>{item.email}</td>
                                <td>
                                    <button>Edit</button>
                                    <button>Delete</button>
                                </td>

                            </tr>

                        ))

                    }
                </tbody>
            </table>
             
        </div>
    );

}
export default Dashboard;