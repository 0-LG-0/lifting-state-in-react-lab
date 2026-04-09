import React from 'react'

const Button = ({ addToBurger, removeFromBurger, item }) => {
  return <button onClick={() => {addToBurger ? addToBurger(item) : removeFromBurger(item)} }>{addToBurger ? '+' : 'X'}</button>
}

export default Button