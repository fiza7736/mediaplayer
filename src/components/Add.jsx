import React from 'react'
import { useState } from 'react';
import { FloatingLabel, Form } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';



function Add() {

  const [videoDetails, setVideoDetails] = useState({ caption: "", imageUrl: "", youtubeUrl: "" })
  console.log(videoDetails);



  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (
    <>
      <h3 className='text-warning'>Upload New Video <button onClick={handleShow} className='btn btn-danger rounded-circle fw-bold'>+</button></h3>

      <Modal
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header closeButton>
          <Modal.Title className='text-warning'>Video Details!!!</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className='rounded border border-danger border-3 p-3'>
            <FloatingLabel
              controlId="floatingInput"
              label="Video Caption"
              className="mb-3"
            >
              <Form.Control onChange={(e) => setVideoDetails({...videoDetails,caption:e.target.value})} type="text" placeholder="Video Caption" />
            </FloatingLabel>
            <FloatingLabel controlId="floatingPassword" label="Image Url" className="mb-3">
              <Form.Control onChange={(e)=>setVideoDetails({...videoDetails,imageUrl:e.target.value})} type="text" placeholder="Image Url" />
            </FloatingLabel>

            <FloatingLabel controlId="floatingPassword" label="Youtube Url">
              <Form.Control onChange={(e)=>setVideoDetails({...videoDetails,youtubeUrl:e.target.value})} type="text" placeholder="Youtube Url" />
            </FloatingLabel>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="primary" onClick={handleClose}>
            Cancel
          </Button>
          <Button variant="secondary">Upload</Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default Add
