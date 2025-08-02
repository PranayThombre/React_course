import React from 'react';
import Card from './Card';
import './Cards.css'
import { useState } from 'react';

const Cards = (props) => {
  let courses = props.courses; 
  let category=props.category;
  const [likeVideoe,setlikeVideoe]=useState([])

  // Helper to flatten the nested course structure
 function getCourses() {
  if (!courses) return [];

  if (category === "ALL") {
    let allCourses = [];
    Object.values(courses).forEach(array => {
      if (Array.isArray(array)) {
        allCourses.push(...array);
      }
    });
    return allCourses;
  } else {
    return courses[category] || [];
  }
}



  const allCourses = getCourses();

  return (
    <div className="cards-container">
      {
        allCourses.map((course) => (
          <Card key={course.id} course={course} 
          likeVideoe={likeVideoe} setlikeVideoe={setlikeVideoe}/>
        ))
      }
    </div>
  );
};

export default Cards;
