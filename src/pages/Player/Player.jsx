import React, { useEffect, useState } from 'react'
import './Player.css'
import back_arrow_icon from '../../assets/back_arrow_icon.png'
import { useNavigate, useParams } from 'react-router-dom'
const Player = () => {
  const{id}=useParams();
  const navigate = useNavigate();
  const [apiData,setApiData]=useState({
    name:"",
    key:"",
    published_at:"",
    typeof:""
  })

  const options={
    method:'GET',
    headers:{ 
      accept:'application/json',
      Authrization:'Bearer eyJhbGcioiJIUzI1NiJ9.'
    }
  };
  useEffect(()=>{
    fetch(`https://api.themoviedb.org/3/movie/${id}vidoes?
    language=en_US`, options)
    .then(response=>response.json())
    .then(response=>setApiData(response.result[0]))
    .catch(err=>console.error(err));


  },[])
  
  return (
    <div className='player'>
      <img src={back_arrow_icon} alt="" onClick={()=>{navigate(-1)}}/>
      <iframe width='90%' height='90%'
      src={`https://www.youtube.com/embed/vgGrGhBVp9I`}
      title='trailer' frameBorder='0' allowFullScreen></iframe>
      <div className="player-info">
        <p>2025-04-15</p>
        <p>10 Minutes Preview</p>
        <p>Clip</p>           
        </div>      
    </div>
  )
}

export default Player
