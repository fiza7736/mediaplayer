import React from 'react'
import { Card } from 'react-bootstrap'
import { Link } from 'react-router-dom'



function Landing() {
  return (
    <>
      <div className='row'>
        <div className="col-lg-6 py-5 ps-5">
          <div className='my-5 ms-5'>
            <h1 style={{ fontFamily: "Dancing script" }} className='fs-1'>Welcome to <span className='text-warning'>Media Player</span></h1>
            <p style={{ fontFamily: "Moon Dance" }} className='mt-4 fs-3'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptate placeat autem esse inventore pariatur delectus optio? Accusantium minima cum expedita adipisci blanditiis ratione voluptate doloremque nesciunt pariatur facere, quibusdam voluptatum.</p>
            <Link to={'/home'}><button className='btn btn-primary mt-4 fw-bold'>Get Started</button></Link>

          </div>
        </div>
        <div className="col-lg-6 py-5 ps-5">
          <img src="https://i.pinimg.com/originals/55/1b/7a/551b7a73b391403190746fcde07a1113.gif" width="450px" height="450px" style={{ borderRadius: 250 }} alt="" />
        </div>

      </div>
      <div>
        <h1 style={{ fontFamily: "Dancing script", fontSize: "40px" }} className='fs-1 text-warning text-center'>Features</h1>
        <div className='row m-5'>
          <div className="col-lg-4 text-center">

            <Card className='p-3 rounded' style={{ width: '16rem' }}>
              <Card.Img style={{width:"200px"}} variant="top" src="https://miro.medium.com/0*f7dq-Q1D-A1Zb7TO.png" />
              <Card.Body>
                <Card.Title className='fw-bold'>Managing Videos</Card.Title>
                <Card.Text>
                  Users can Upload,view and remove the video
                </Card.Text>
              </Card.Body>
            </Card>

          </div>
          <div className="col-lg-4 text-center">
            <Card className='p-3 rounded' style={{ width: '16rem' }}>
              <Card.Img style={{width:"200px"}} variant="top" src="https://cdn-icons-png.flaticon.com/512/3902/3902184.png" />
              <Card.Body>
                <Card.Title className='fw-bold'>Categorize Videos</Card.Title>
                <Card.Text>
                  Users can categorise the video by drag and drop.
                </Card.Text>
              </Card.Body>
            </Card>
          </div>
          <div className="col-lg-4 text-center">

             <Card className='p-3 rounded' style={{ width: '16rem' }}>
              <Card.Img style={{width:"200px"}} variant="top" src="https://toppng.com/uploads/thumbnail/logo-viewer-youtube-11549681343m5qgdncqbw.png" />
              <Card.Body>
                <Card.Title className='fw-bold'>Managing History</Card.Title>
                <Card.Text>
                  Users can manage the watch history of all video
                </Card.Text>
              </Card.Body>
            </Card>
          </div>

        </div>
      </div>

      <div className='m-4'>

        <div className='row border p-3 border-primary border-3 rounded'>
         
          <div className="col-lg-6">  
            <h1 className='text-warning fw-bold' style={{ fontFamily: "Moon Dance" }}>Simple,Fast and Powerful</h1>
            <div className='mt-4'>
              <p>
                <span className='text-danger fw-bold'>Play Everything : </span>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Rem quo reiciendis hic eligendi corrupti id excepturi nisi? Voluptatem alias odit amet autem, quam totam, porro, corrupti est inventore voluptas tempora!
              </p>
              <p>
                <span className='text-danger fw-bold'>Manage Videos : </span>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed odit asperiores nesciunt, fugiat officiis animi beatae neque sapiente eveniet soluta itaque reiciendis laboriosam. Sint odit quas eius non at reprehenderit.
              </p>
              <p>
                <span className='text-danger fw-bold'>Watch History : </span>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Vitae necessitatibus velit impedit tenetur incidunt optio et quis at, ut in cupiditate inventore aliquam accusamus labore corrupti explicabo voluptatum ullam neque?
              </p>
            </div>
          
          </div>
           <div className="col-lg-6">
              <iframe className='w-100' height="315" src="https://www.youtube.com/embed/ET9SHYzMz_4?si=msxoWWhnLFRRX2WM" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

          </div>

        </div>

      </div>
    </>
  )
}

export default Landing
