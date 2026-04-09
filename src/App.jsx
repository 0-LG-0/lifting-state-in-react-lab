import { useState } from 'react'

// src/App.jsx

import './App.css';
import IngredientList from './components/IngredientList/IngredientList';
import BurgerStack from './components/BurgerStack/BurgerStack';

const App = () => {
  const availableIngredients = [
    { name: 'Kaiser Bun', color: 'saddlebrown' },
    { name: 'Sesame Bun', color: 'sandybrown' },
    { name: 'Gluten Free Bun', color: 'peru' },
    { name: 'Lettuce Wrap', color: 'olivedrab' },
    { name: 'Beef Patty', color: '#3F250B' },
    { name: 'Soy Patty', color: '#3F250B' },
    { name: 'Black Bean Patty', color: '#3F250B' },
    { name: 'Chicken Patty', color: 'burlywood' },
    { name: 'Lettuce', color: 'lawngreen' },
    { name: 'Tomato', color: 'tomato' },
    { name: 'Bacon', color: 'maroon' },
    { name: 'Onion', color: 'lightyellow' },
    { name: 'Cheddar Cheese', color: '#FDE18B' },
    { name: 'Swiss Cheese', color: '#F1E1A8' },
  ];
  const [ingredients, setIngredients] = useState([])
  const [counter, setCounter] = useState(0)
  
  const addToBurger = (target) => {
    const name = target.name
    {if (!name.includes('Bun') && !name.includes('Wrap') || counter < 3 && name.includes('Bun') || counter <3 && name.includes('Wrap')) {
      setIngredients([...ingredients, target])
     }}
      {if (name.includes('Bun') && counter < 3 || name.includes('Wrap') && counter < 3){
      setCounter(counter + 1)
      }}
    }

  const removeFromBurger = (target) => {
      const name = target.name
      {if (name.includes('Bun') || name.includes('Wrap')) {
        setCounter(counter - 1)
      }}
      const bIndex = ingredients.findIndex(b => b === target)
      const updatedIngredients = [...ingredients]
      updatedIngredients.splice(bIndex, 1)
      setIngredients(updatedIngredients)
     
  }

  return (
    <main>
      <h1>Burger Stacker</h1>
      <section>
        <IngredientList 
        items={availableIngredients} 
        addToBurger={addToBurger}
        />
        <BurgerStack 
        items={ingredients} 
        removeFromBurger={removeFromBurger}
        />
      </section>
    </main>
  );
};

export default App;