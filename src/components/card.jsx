import React from 'react'
import {Bookmark} from 'lucide-react'

const card = (props) => {
    
  return (
    <div>
      <div className='card'>
        <div className='top'>
          <img src={props.logo} alt="" />
          <h2>Save <Bookmark size={29} strokeWidth={1.25} /> </h2>
        </div>
        <div className='mid'>
          <span className='company'>
            <h2>{props.company}</h2>
            <h4 className='five'>{props.date}</h4></span>
           <h2 className='senior'>{props.post}</h2>
           <span className='side'>
           <h2 className='part'>{props.tag1}</h2>
           <h2 className='full'>{props.tag2}</h2>
           </span>

          
        </div>
        <div className='bottom'>
          
          <h1>{props.pay}</h1>
          <h3>{props.location}</h3>
          <button>Apply Now</button>

        </div>

      </div>

    </div>
  )
}

export default card
