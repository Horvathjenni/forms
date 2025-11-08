
import { format } from 'path';
import './App.css';
import { FormEvent, useState } from 'react';
//kell a usetate tipusa miatt!
type Errors = Record<string,string>

function App() {
  
  const [error,setError]=useState<Errors>({});


  const handleSubmit=(e: FormEvent<HTMLFormElement>)=>{
    e.preventDefault();
    const newerror:Errors={};
    
    const form= new FormData(e.currentTarget);
    const firstname= form.get('firstname')
    const keresztnev=form.get('keresztnev')
    const position=form.get('position')

    const checkBox=form.get('checkBox')


    if(!firstname){
      newerror.firstname='A mező kitöltése kötelező'
    }

    if(firstname?.toString().trim().length==0){
      newerror.firstname='A mező nem lehet " "'
    }

    // const szoveg = 'szia' = 4
    // const szoveg = 'szia ' = 5
    // const szoveg = ' szia  ' = 7
    // szoveg.trim() = '' 0


    if(!keresztnev){
      newerror.keresztnev='A mező kitöltése kötelező'
    }

     if(keresztnev?.toString().trim().length==0){
      newerror.keresztnev='A mező nem lehet " "'
    }



    if(!position){
      newerror.position='válassz egy opciót'
    }
    


    if(!checkBox){
      newerror.checkBox='kérem checkeljen'
    }




    setError(newerror)


    console.log(firstname)
    console.log(keresztnev)
    console.log(position)


  }
  return (
    <form onSubmit={handleSubmit}>
      <label>Vezetéknév</label>
      <input type="text" name='firstname' />

      <p>{error.firstname}</p>

      <label>Keresztnév</label>
      <input type="text" name='keresztnev' />
      <p>{error.keresztnev}</p>
    
   


    <select name="position">
      <option value=''>Kérlek válassz egy opciot</option>
      <option value="dev">Developer</option>
      <option value="des">Desinger</option>

    </select>
    <p>{error.position}</p>
    

      <button type='submit'>regisztráció</button>

      <input type="checkbox"  name="checkBox" value="cbox"></input>
      <p>{error.checkBox}</p>

      

    </form>
    
  );
}

export default App;
