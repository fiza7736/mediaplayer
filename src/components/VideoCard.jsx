import React, { useState } from 'react'
import { Card, Modal } from 'react-bootstrap'



function VideoCard() {
   const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  return (
    <>
      <Card >
      <Card.Img onClick={handleShow}  variant="top" className='img-thumbnail' src="https://static.toiimg.com/photo/msid-123054569/123054569.jpg?89652" />
      <Card.Body>
        <Card.Title className='d-flex align-items-center '>Lokah</Card.Title>
       <button className='btn'><i className="fa-solid fa-trash text-danger"></i></button>
      </Card.Body>
    </Card>

     <Modal size='lg' show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Lokah</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <iframe className='w-100' height="315" src="https://www.youtube.com/embed/q025lNfr9aU?si=LmTDgmb9AY2Z_Gna" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        </Modal.Body>
        
      </Modal>
    </>
  )
}

export default VideoCard
