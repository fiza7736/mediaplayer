import React from 'react'
import { Link } from 'react-router-dom'


function Footer() {
  return (
    <>
      <div className='row g-5 p-5 shadow'>
        <div className="col-lg-6">

          <h3 style={{ fontFamily: "Dancing script" }} className='fs-1 text-secondary'>
            <i className="fa-solid fa-photo-film"></i>  {''}
            Media Player</h3>
          <p style={{ fontFamily: "Alan Sans", textAlign: "justify" }} className='mt-4 text-white'>Lorem ipsum dolor amet consectetur adipisicing elit. Fugit accusantium dolorum vitae odit recusandae inventore praesentium tenetur, ab quae eius ea, consequuntur molestias excepturi maiores deserunt molestiae nesciunt et quaerat? consectetur adipisicing elit. Voluptate placeat autem esse inventore pariatur delectus optio? Accusantium minima cum expedita adipisci blanditiis ratione voluptate doloremque nesciunt pariatur facere, quibusdam voluptatum.</p>

        </div>
        <div className="col-lg-1">
          <h3 className='text-secondary'>Links</h3>
          <div className='mt-4'>
            <Link style={{ fontFamily: "Alan Sans" }} className='text-decoration-none d-block text-white' to={'/'}>Landing</Link>
            <Link style={{ fontFamily: "Alan Sans" }} className='text-decoration-none d-block text-white' to={'/'}>Home</Link>

            <Link style={{ fontFamily: "Alan Sans" }} className='text-decoration-none d-block text-white' to={'/'}>History</Link>

          </div>

        </div>
        <div className="col-lg-1">
          <h3 className='text-secondary'>Guides</h3>
          <div className='mt-4'>
            <Link style={{ fontFamily: "Alan Sans" }} className='text-decoration-none d-block text-white' to={'/'}>React</Link>
            <Link style={{ fontFamily: "Alan Sans" }} className='text-decoration-none d-block text-white' to={'/'}>React-Bootstrap</Link>

            <Link style={{ fontFamily: "Alan Sans" }} className='text-decoration-none d-block text-white' to={'/'}>React-Router</Link>

          </div>



        </div>
        <div className="col-lg-4 ps-5">

          <h3 className='text-secondary'>Contact Us</h3>

          <div className='mt-4'>

            <div className='d-flex'>
              <input type="text" className='form-control rounded shadow' placeholder='enter email' />
              <button className='btn ms-2 btn-danger rounded shadow'><i className="fa-solid fa-arrow-right"></i></button>
            </div>

            <div className='d-flex mt-4'>
              <i className="fa-brands fa-github fa-xl me-3 text-warning"></i>
              <i className="fa-brands fa-linkedin fa-xl me-3 text-warning"></i>
              <i className="fa-brands fa-facebook fa-xl me-3 text-warning"></i>
              <i className="fa-brands fa-twitter fa-xl me-3 text-warning"></i>
              <i className="fa-brands fa-instagram fa-xl me-3 text-warning"></i>
              <i className="fa-solid  fa-phone fa-xl me-3 text-warning"></i>




            </div>





          </div>



        </div>

      </div>
    </>
  )
}

export default Footer
