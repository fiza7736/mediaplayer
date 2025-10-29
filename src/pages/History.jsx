import React from 'react'
import { Table } from 'react-bootstrap'
import { Link } from 'react-router-dom'


function History() {
  return (
    <div>
      <div className='d-flex justify-content-between'>
       <div> <h1 className='m-5 text-warning'>Watch History</h1></div>
<div className='m-5 ms-5'>
                        <Link to={'/home'} className='text-decoration-none fw-bold text-danger '>Back to <i class="fa-solid fa-house"></i> </Link>
  
</div>
      </div>

      <div className='m-5 row text-white p-3'>
        <Table>
      <thead>
        <tr>
          <th>#</th>
          <th>Caption</th>
          <th>Url</th>
          <th>Date & Time</th>
          <th>....</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>1</td>
          <td>Lokah</td>
          <td><a href="https://getbootstrap.com">https://getbootstrap.com</a></td>
          <td>7/12/2025, 1:54:23 PM</td>
          <td><i className="fa-solid fa-trash text-danger"></i></td>
        </tr>
        <tr>
          <td>2</td>
          <td>Dude</td>
          <td><a href="https://getbootstrap.com">https://getbootstrap.com</a></td>
          <td>7/12/2025, 1:54:23 PM</td>
          <td><i className="fa-solid fa-trash text-danger"></i></td>
        </tr>
        <tr>
          <td>3</td>
          <td>Culpa mia</td>
          <td><a href="https://getbootstrap.com">https://getbootstrap.com</a></td>
          <td>7/12/2025, 1:54:23 PM</td>
          <td><i className="fa-solid fa-trash text-danger"></i></td>
          
         
        </tr>
         <tr>
          <td>4</td>
          <td>ARM</td>
          <td><a href="https://getbootstrap.com">https://getbootstrap.com</a></td>
          <td>7/12/2025, 1:54:23 PM</td>
          <td><i className="fa-solid fa-trash text-danger"></i></td>
          
         
        </tr>
      </tbody>
    </Table>
            
      </div>

    </div>
  )
}

export default History
