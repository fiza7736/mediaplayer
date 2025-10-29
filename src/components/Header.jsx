import React from 'react'
import { Container, Navbar } from 'react-bootstrap'

function Header() {
  return (
    <Navbar className="bg-primary">
        <Container>
          <Navbar.Brand className='text-white fw-bold'>
            <i className="fa-solid fa-photo-film"></i>  {''}
            Media Player
          </Navbar.Brand>
        </Container>
      </Navbar>
  )
}

export default Header
