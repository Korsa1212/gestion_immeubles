import React, { useState } from 'react';


function Form() {

    const [form, setForm] = useState({
        name: '',
        email: ''
       
    });
    let Message = (e) => {
        e.preventDefault();
        alert(`Name: ${form.name} \n Email: ${form.email}`);
    }

  return (
    <>
        Name : <input value={form.name} onChange={(e)=>setForm({...form ,name : e.target.value}) } /> <br/><br />
        Email : <input value={form.email} onChange={(e)=>setForm({...form ,email: e.target.value })}/> <br/><br />
        <button type="submit" onClick={Message}>Submit</button>


    </>

  )
}
export default Form;