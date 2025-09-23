import React, { use } from 'react';
import Country from './element/Country';
import './element/Country.css'

const Header = ({countryData}) => {
    const data=use(countryData)
    const country=data.countries
    return (
        <div>
            <h1>THE counterys:{country.length} </h1>
            <div className='forGrid'>
            {
                country.map(countrys=><Country countrys={countrys}></Country>)
            }</div>
            </div>
        
    );
};

export default Header;