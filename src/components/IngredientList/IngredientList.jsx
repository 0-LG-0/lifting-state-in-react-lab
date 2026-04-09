// src/components/IngredientList/IngredientList.jsx
import React from 'react'
import Button from '../Ingredient/Ingredient';

const IngredientList = ({ items, addToBurger }) => {

  return <ul>
    {items.map((item, index) => (
        <li key={`${item.name}-${index}`} style={{backgroundColor: `${item.color}` }}>
            {item.name}
            <Button 
            item= {item}
            addToBurger= {addToBurger}
            />
        </li>
    ))}
  </ul>;
};

export default IngredientList;
