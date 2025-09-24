import React, { useState } from 'react';
import './Country.css'


const Country = ({countrys,visitedHendeler}) => {
    const[visited,setVisited] =useState(false)
    
const clickVisited=()=>{
    if(visited){
        setVisited(false)
    }
    else{
        setVisited(true)
    }
    visitedHendeler({countrys})
}


    return (
        <div className={`country ${visited && 'viseted-card'}`}>
        <div >
              
           {countrys.name.official!='State of Israel'?<img src={countrys.flags.flags.png} alt={countrys.flags.flags.alt} />:''} 
            {countrys.name.official!='State of Israel'?<h2>name:{countrys.name.official}</h2>:<h1>i ban it</h1>} 
           {countrys.name.official!='State of Israel'?<p>area:{countrys.area.area} {countrys.area.area>10000?"big country":"small country"}</p>:''}  
           <button onClick={clickVisited}>{visited?'visited':'Not visited'}</button>
        </div>
        </div>
    );
};

export default Country;