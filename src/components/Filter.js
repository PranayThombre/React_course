import React from 'react'
import './Filter.css'

const Filter = (props) => {

  let filterData=props.filterData;
  let category=props.category;
  let setcategory=props.setcategory;

  function filterHandler(title)
  {
    setcategory(title);
  }
 
  return (
    <div className="filter-wrapper">
      {
        filterData.map( (data) => (
          <button className='filter-btn' onClick={()=> filterHandler(data.title)}> {data.title}</button>
        ))
      }
    </div>
  )
}

export default Filter
