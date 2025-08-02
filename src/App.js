import logo from './logo.svg';
import './App.css';
import Navbar from './components/Navbar';
import Filter from './components/Filter';
import Cards from './components/Cards';
import {useState} from 'react';
import { useEffect } from 'react';
import { apiUrl,filterData } from './data';
import { toast } from 'react-toastify';
import Spinner from './components/Spinner';


const App = () => {

  const [courses,setCourses]=useState(null)
  const[loading,setLoading]=useState(true)
  const [category,setcategory]=useState("ALL")

  async function fetchData() {
    setLoading(true);
    try{
    let response=await fetch(apiUrl);
    let output =await response.json();

    setCourses(output.data);
    }
    catch(error)
    {
      toast.error("Network Promblem ");
    }
    setLoading(false);
    
  }

  useEffect( ()=>
  {
    fetchData();
  },[])

  return (
    <div  className="app">
       <div>
        <Navbar></Navbar>
       </div>
        
      <div>
        <Filter filterData={filterData}  category={category} setcategory={setcategory}></Filter>
      </div>
      
      <div>
        {loading ? (
          <Spinner />
        ) : (
          <Cards courses={courses} category={category}/>
        )}
       
      </div>
      

    </div>
  )
}

export default App

