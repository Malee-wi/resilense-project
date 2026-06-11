import Hero from './Hero'
import Navigation from './Navigation'
import { Button } from "./Button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "./card";
import { Badge } from "./badge";
import Products from './Products';



function App() {

  const name = 'Resilience';
  const cartCount = 2;

  return (
    <>
      <div className="p-4">
        <Navigation name={name} cartCount={cartCount}/>
        <Hero/>
        <Products/>
        
      </div>
    </> 
  )
}

export default App
