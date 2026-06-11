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



function App() {

  const name = 'Resilience';
  const cartCount = 2;

  return (
    <>
      <div className="p-4">
        <Navigation name={name} cartCount={cartCount}/>
        <Hero/>
        <div className="p-4 w-[500px]">
        <Card className="border-2">
          <CardHeader>
            <Badge className="w-fit">New</Badge>
            <CardTitle>Product Name</CardTitle>
            <CardDescription>Product Description</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Product Content</p>
          </CardContent>
          <CardFooter>            
            <Button>Buy Now</Button>
          </CardFooter>
        </Card>
      </div>
        
      </div>
    </> 
  )
}

export default App
