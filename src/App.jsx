

import { Suspense } from 'react'
import Header from '../countre/header'
import './App.css'


const countryData = fetch("https://openapi.programming-hero.com/api/all")
.then(res =>res.json())

function App() {
  


  return (
    <>
       <Suspense fallback={<p>loading..........</p>}>
        <Header countryData={countryData}></Header>
       </Suspense>
       
      
  
    </>
  )
}

export default App
