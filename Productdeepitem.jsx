import React from 'react'
import PropTypes from 'prop-types'
import { useContext } from 'react'
import { UserContext } from '../App'
const Productdeepitem = ({deepname="samesung",deepprice=23000,deepdesc="super power"}) => {
    let {user}=useContext(UserContext);
  return (
    <div>
     
        <section>
           <article>
        <h6>UserName:{user.uName}</h6>
        <h6>email:{user.email}</h6>
      </article>
            <h6>{deepname}</h6>
            <h6>{deepprice}</h6>
            <p>{deepdesc}</p>


        </section>
    </div>
  )
}

export default Productdeepitem

// Productdeepitem.defaultProps={
//   deepname:"samesung",
//   deepprice:23000,
//   deepdesc:"super power"
// }

Productdeepitem.propTypes={
    deepname:PropTypes.number.isRequired,
    deepprice:PropTypes.string.isRequired,
    deepdesc:PropTypes.string.isRequired
}