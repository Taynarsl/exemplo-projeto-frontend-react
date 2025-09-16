import { useState,useEffect } from "react";

function Usuarios (){
    const [usuarios,setUsuarios] = useState([]);
    const [loading,setLoading] = useState(true);
    const [error,setError] = useState("");

    useEffect(
       ()=>{
        fetch("https://jsonplaceholder.typicode.com/users")
            .then((response)=>{
                if(response.status>=400){
                    throw new Error("Erro ao buscar usuários.");

                }
                return response.json();
            })
            .then((data)=>{
               setUsuarios(data);
               setLoading(false);
            })
            .catch((err)=>{
                setError(err.message);
                setLoading (false);
            })
       },[]);
    if (loading) return <p>⏳ Carregando...</p>;
    if (error) return <p>❌ {error}</p>;
    
    return (
        <div>
            <h2>Lista de usuários.</h2>
            <ul>
                {
                    usuarios.map((u)=>{
                        <li key={u.id}>{u.name} - {u.email}</li>
                    })
                }
            </ul>
        </div>
    );
}

export default Usuarios;