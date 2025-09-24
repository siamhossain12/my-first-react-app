import React, { use, useState } from 'react';
import Country from './element/Country';
import './element/Country.css'

const Header = ({countryData}) => {
    const data=use(countryData)
    const country=data.countries
    const [counttryData,setCounttryData]=useState([])
    const visitedHendeler=({countrys})=>{
        console.log('i have isited',countrys)
         const newCounttryData=[...counttryData,countrys]
         setCounttryData(newCounttryData)
    }

    return (
        <div>
            <h1>THE counterys:{country.length} </h1>
            <h3>the country i visited:{counttryData.length}</h3>
            <ol>
            { 
             counttryData.map(country=><li>{country.name.common}</li>  )
                
                }
                </ol>
            <div className='forGrid'>
            {
                country.map(countrys=><Country 
                    countrys={countrys}
                    visitedHendeler={visitedHendeler}

                    ></Country>)
            }</div>
            </div>
        
    );
};

export default Header;