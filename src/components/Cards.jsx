import React from 'react'
import image from '../assets/profile.png'
const Cards = () => {
    const students=[{ 
        img:image,
        name:'faruk',
        des:'hi i am faruk'
    }, { 
        img:image,
        name:'sanjai',
        des:'hi i am sanjai'
    }]
  return (
    <>
      <section>
        <div className='cards'>{
            students.map((s,i)=>(
                <div className='card'>
                <img src={s.img} alt="" />
                <h1>{s.name}</h1>
                <p>{s.des}</p>
            </div>
            ))
            }
        </div>
      </section>
    </>
  )
}

export default Cards