import React from 'react'
import { Button, Card } from 'react-bootstrap';
import Name from './Name';
import Price from './Price';
import Descreption from './Descreption';
import Image from './Image';


const Mycard = () => {
    let name = "john"
  return (

    <div className='container border rounded py-5'>
      <Card style={{ width: "18rem" }}>
        <Card.Body>
           <Image/>
          <Card.Title>
            <Name />
          </Card.Title>
          <Card.Text>
            <Descreption />
          </Card.Text>
          <Price />
          <Button variant="primary">Go somewhere</Button>
        </Card.Body>
      </Card>
    </div>
  );
}

export default Mycard