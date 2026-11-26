import React from 'react';
import Pfp from "../../../Assets/profile pic.jpg"

const AboutMeSection: React.FC = () => {
  const name = "Gly Vu";
  const descriptionOpening = "Software Engineer with 3 years of experience bringing ML-enabled systems into production and making them easier to test, debug, and evolve.";
  const descriptionEnding = "Takes ownership across technical and team boundaries, works closely with stakeholders to make practical trade-offs, and delivers maintainable solutions that improve how people work.";
  return (
    <div className="aboutMe">
      <div className="pfpCollisionDetection group ">
        <div className="pfpBorder 
                group-hover:shadow-[15px_30px_60px_-15px_rgba(0,0,0,1)]
                group-hover:translate-x-[-0.6vw]
                group-hover:translate-y-[-1vw]
                group-hover:duration-200
                ">
          <img src={Pfp} className="pfp
                    group-hover:scale-[2.6] 
                    group-hover:translate-x-[0vw]
                    group-hover:translate-y-[0vw]
                    group-hover:duration-200
                    " alt='' ></img>
        </div>
      </div>
      <div className="descriptionBorder group">
        <div className="description
                group-hover:shadow-[15px_30px_60px_-15px_rgba(0,0,0,1)]
                group-hover:translate-x-[-0.6vw]
                group-hover:translate-y-[-1vw]
                group-hover:duration-100
                ">
          <h1 className='text-lg font-bold'>{name}</h1>
          <p>{descriptionOpening}</p>
          <p>{descriptionEnding}</p>
        </div>
      </div>
    </div>
  )
}

export default AboutMeSection
