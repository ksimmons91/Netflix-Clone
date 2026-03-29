import React, {useRef, useEffect, useState} from 'react'
import './TitleCards.css'
import cards_data from '../../assets/cards/Cards_data'
import { Link } from 'react-router-dom'

const TitleCards = ({title, category}) => {

const [apiData, setApiData] = useState([])
  const cardsRef = useRef()

const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiY2Y1ZDg1MjBjNjQ5NDU5ZTA4YjA4MzRmYjBiMmQwZSIsIm5iZiI6MTc3NDY5MDA4Ny4yLCJzdWIiOiI2OWM3OWYyN2E3YTg5ZDJkN2Y5ZDRhMzQiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.OZMNm7XNSJ_FywNmEIoMy8ToZlKG9GoQy6kdP7m6Td8'
  }
};

useEffect(() => {
  
  fetch(`https://api.themoviedb.org/3/movie/${category ? category : "now_playing"}`, options)
  .then(response => response.json())
  .then(response => setApiData(response.results))
  .catch(err => console.error(err));

  cardsRef.current.addEventListener('wheel', handleWheel)
},[])

const handleWheel = (event) => {
  event.preventDefault()
  cardsRef.current.scrollLeft += event.deltaY
}

  return (
    <div className='title-cards'>
      <h2>{title?title:"Popular on Netflix"}</h2>
      <div className="card-list" ref={cardsRef}>
        {apiData.map((card, index) => {
          return (
            <Link to={`/player/${card.id}`} key={index}>
            <div className="card">
              <img src={`https://image.tmdb.org/t/p/w500/`+card.poster_path} alt="" />
              <p>{card.original_title}</p>
            </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

export default TitleCards
