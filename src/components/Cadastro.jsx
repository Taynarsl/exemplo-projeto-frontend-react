import { useState } from "react";
import InputField from "./InputField";

function Cadastro(){
    const [form,setForm] = useState({nome:'',email:'', idade:'', senha:'', confirmaSenha:''});
    const [errors,setErrors] = useState({nome:'',email:'', idade:'', senha:'', confirmaSenha:''});
    const validators = {
        nome: (value) => (! value.trim()?"O nome é obrigatório":""),
        email: (value) => (! value.includes("@")?"O email deve conter @":""),
        senha: (value) => ( value.length<6?"A senha deve ter pelo menos seis caracteres.":""),
        idade: (value) => ( Number(value)<18?"A idade deve ser maior ou igual a 18.":""),
    };
    function handleChange(e){
        const {name,value} = e.target;
        setForm({...form,[name]:value});
        const errormsg = validators[name]?validators[name](value):"";
        setErrors({...errors,[name]:errormsg}); 
    } 
    function handleSubmit(e){
        e.preventDefault();
        if(form.senha !== form.confirmaSenha){ 
            alert('As senhas não são iguais!');
            return;
        }
        const newErrors ={
            nome:validators.nome(form.nome),
            email:validators.email(form.email),
            senha:validators.senha(form.senha)
        };
        setErrors(newErrors);
        const hasErrors = Object.values(newErrors).some(Boolean);
        if (!hasErrors){
        alert(`nome: ${form.nome} | email: ${form.email} | idade: ${form.idade} | senha:${form.senha} | confirmaSenha:${ form.confirmaSenha}`);
        };
    }
    return (
        <form onSubmit={handleSubmit}>
           
            <InputField
                label="nome"
                type="text" name="nome" value={form.nome} onChange={handleChange}
                error ={errors.nome}
            />
            
             <InputField
                label="email"
                type="email" name="email" value={form.email} onChange={handleChange}
                error ={errors.email}
            />
            
            <InputField
                label="idade"
                type="number" name="idade" value={form.idade} onChange={handleChange}
                error ={errors.idade}
            />
            
             <InputField
                label="senha"
                type="password" name="senha" value={form.senha} onChange={handleChange}
                error ={errors.senha}
            />
            
             <InputField
                label="confirmaSenha"
                type="password" name="confirmaSenha" value={form.confirmaSenha} onChange={handleChange}
                error ={errors.confirmaSenha}
            />
            <button type="submit">Cadastrar</button>
        </form>
    );
}

export default Cadastro;