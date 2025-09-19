export default function InputField ({label,type,name,value,onChange,error
}){
    return (
        <div style={{marginBottom:"1rem"}}>
            <label>{label}</label>
            <input type={type} name={name} value={value} onChange={onChange} style={{display:"block", marginTop:"0.25rem"}}/> 
            {error && <span style={{color:"red",fontSize:"0.9rem"}}>{error}</span>}
        </div>
    )
}