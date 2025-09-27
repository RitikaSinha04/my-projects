import React, { useEffect, useState } from 'react'
import SideBar from '../SideBar'
import { Link, useParams } from 'react-router-dom'
import { getCheckOut } from "../../../store/ActionCreators/CheckOutActionCreator"
import { useDispatch, useSelector } from 'react-redux'


export default function AdminCheckOut() {
  var [data, setData] = useState([])
  var stateData = useSelector((state) => state.CheckOutStateData)
  var dispatch = useDispatch()
  let { id } = useParams()

  function getAPIData() {
    dispatch(getCheckOut())

    if (stateData.length) {
      setData(stateData.slice(1).reverse())
    }

  }

  useEffect(() => {
    getAPIData()

  }, [stateData.length])
  return (
    <div className="container-fluid my-3">
      <div className="row">
        <div className="col-md-2">
          <SideBar />
        </div>
        <div className="col-md-10">
          <h5 className='bg-primary p-2 rounded text-light text-center'>CheckOuts</h5>

          <div className="table-responsive">

            <table className='table table-bordered'>
              <tbody>
                <tr>
                  <th>ID</th>
                  <th>Order Status</th>
                  <th>Payment Mode</th>
                  <th>Payment Status</th>
                  <th>Subtotal</th>
                  <th>Total</th>
                  <th>Shipping</th>
                  <th>Date</th>
                  <th></th>
                </tr>
                {
                  data.map((item, index) => {
                    return <tr key={index}>
                      <td>{item.id}</td>
                      <td>{item.orderStatus}</td>
                      <td>{item.paymentmode}</td>
                      <td>{item.paymentstatus}</td>
                      <td>{item.subtotal}</td>
                      <td>{item.total}</td>
                      <td>{item.shipping}</td>
                      <td>{item.date}</td>
                      <td><Link to={`/admin-single-checkout/${item.id}`}> <i className='fa fa-eye' title='Edit' /></Link></td>
                      {/* <td>
                        {
                          item.status==="Done"?
                          <button className="btn text-primary" onClick={()=>deleteItem(item.id)}><i className='fa fa-trash' title='Delete'/></button>:
                          ""
                        }
                      </td> */}

                    </tr>

                  })
                }
              </tbody>
            </table>
          </div>
          <div className="row mt-3">
            <div className="col-md-6">
            </div>
            <div className="col-md-6">
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
