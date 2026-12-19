import React from 'react'

const Card = (props) => {
  return (
    <div className='card' style={{overflow:"hidden"}}>
      <img src="https://imgs.search.brave.com/oP9KbPUbsy3o0-ENUMqhNIKPUuVAcjmoICXDTH7LW7E/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzA5LzE1Lzc0LzI2/LzM2MF9GXzkxNTc0/MjY3MV9KTDRETG1s/Nk9EZUx2amRwNEVj/bE9nanRUV2p0Snly/Mi5qcGc" 
      alt="Card Image" width={333} style={{background: 'lightgray', border: '1px solid #ccc'}} />
      <h3>{props.title}</h3>
      <p>{props.description}</p>
    </div>
  )
}

export default Card
