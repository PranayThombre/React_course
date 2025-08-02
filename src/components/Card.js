import React from 'react';
import { useState } from 'react';
import { toast } from 'react-toastify';
import { FcLike ,FcLikePlaceholder} from 'react-icons/fc';
import './Card.css'; // 💡 Add this file

const Card = ({ course,likeVideoe, setlikeVideoe }) => {

    

    function clickHandler()
    {
        
        if (likeVideoe.includes(course.id)){
            setlikeVideoe((prev) => prev.filter ( (cid) => (cid !== course.id )));
            toast.warning("liked removed");
        }
        else{
            if(likeVideoe.length === 0)
            {
                setlikeVideoe([course.id])

            }
            else{
                setlikeVideoe((prev) => [...prev,course.id])
            }
            toast.success("Liked Sucessfully");
        }
    }

  return (
    <div className="card">
      <img src={course.image.url} alt={course.title} className="card-image" />

      <div className="card-body">
        <div className="card-header">
          <button className="like-button" onClick={clickHandler}>
            {
               likeVideoe.includes(course.id)?(<FcLike />) :(<FcLikePlaceholder></FcLikePlaceholder>)
            }
            
          </button>
        </div>

        <p className="card-title">{course.title}</p>
        <p className="card-description">
            {
                course.description.length>150?(course.description.substr(0,150))+"....":(course.description)
            }
            </p>
      </div>
    </div>
  );
};

export default Card;
