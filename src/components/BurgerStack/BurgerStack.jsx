// src/components/BurgerStack/BurgerStack.jsx
import Button from '../Ingredient/Ingredient';

const BurgerStack = ({ items, removeFromBurger }) => {
  return (
    <>
    {items.length === 0 ? <h1 style={{marginLeft: '10%'}}>No Ingredients</h1> : 
    <ul >
    {items.map((item, index) => (
        <li key={`${item.name}-${index}`} style={{backgroundColor: `${item.color}` }}>
            {item.name}
            <Button 
            item= {item}
            removeFromBurger= {removeFromBurger}
            />
        </li>
    ))}
  </ul>
  }
  </>
  )
};

export default BurgerStack;
