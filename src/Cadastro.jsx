import { useState } from "react";

function Cadastro(){
    const [form,setForm] = useState({nome:'',email:'', idade:'', senha:'', confirmaSenha:''});
    function handleChange(e){
        const {name,value} = e.target;
        setForm({...form,[name]:value}); 
    } 
    function handleSubmit(e){
        e.preventDefault();
        if(form.senha !== form.confirmaSenha){
            alert('As senhas não são iguais!');
            return;
        }
        alert(`nome: ${form.nome} | email: ${form.email} | idade: ${form.idade} | senha:${form.senha} | confirmaSenha:${ form.confirmaSenha}`);
    }
    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="nome">nome:</label>
                <input type="text" name="nome" value={form.nome} onChange={handleChange} placeholder="Digite seu nome." />
            </div>
            <div>
                <label htmlFor="email">email:</label>
                <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Digite seu email." />
    
            </div>
            <div>
                <label htmlFor="idade">idade:</label>
                <input type="number" name="idade" value={form.idade} onChange={handleChange} placeholder="Digite sua idade." />
            </div>
            <div>
                <label htmlFor="senha">senha:</label>
                <input type="password" name="senha" value={form.senha} onChange={handleChange} placeholder="Digite sua senha." />
            </div>
            <div>
                <label htmlFor="confirmaSenha">confirmaSenha:</label>
                <input type="password" name="confirmaSenha" value={form.confirmaSenha} onChange={handleChange} placeholder="Digite sua consfirmação de senha." />
            </div>
            <button type="submit">Cadastrar</button>
        </form>
    );
}

export default Cadastro;