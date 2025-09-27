import React, { useEffect, useState } from 'react'
import SideBar from '../SideBar'
import { useNavigate, useParams } from 'react-router-dom'
import {getCheckOut, updateCheckOut } from "../../../store/ActionCreators/CheckOutActionCreator"
import { useDispatch, useSelector } from 'react-redux'


export default function SingleCheckOut() {
  var [data, setData] = useState([])
  var [user, setUser] = useState({})
  var [paymentstatus, setSetpaymentstatus] = useState("")
  var [orderstatus, setOrderstatus] = useState("")
  var { id } = useParams()
  var navigate = useNavigate()
  var stateData = useSelector((state) => state.CheckOutStateData)
  var dispatch = useDispatch()
  var { id } = useParams()

  async function getAPIData() {
    dispatch(getCheckOut())

    if (stateData.length) {
      var item = stateData.slice(1).find((x) => x.id === Number(id))
      if(item){
        setData(item)
        setOrderstatus(item.orderStatus)
        setSetpaymentstatus(item.paymentstatus)
      }
    

      var response = await fetch("http://localhost:8001/user/" + item.userid, {
        method: "get",
        headers: {
          "content-type": "application/json"
        }

      })
      response = await response.json()
      setUser(response)
    }

  }

  function updateItem(){
    dispatch(updateCheckOut({...data,orderStatus:orderstatus,paymentstatus:paymentstatus}))
    setData({...data,orderStatus:orderstatus,paymentstatus:paymentstatus})
  }

  function updateItem(id) {
    // if(window.confirm("Sure,You want to Delete record"));
    // dispatch(deleteCheckOut({id:id}))
    // navigate("/admin-CheckOut")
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
                  <th>Id</th>
                  <td>{data.id}</td>
                </tr>
                <tr>
                  <th>User</th>
                  <address>
                    {user.name}<br />
                    {user.email}/{user.phone}<br />
                    {user.address}<br />
                    {user.pin},{user.city},{user.state}
                  </address>
                </tr>
                <tr>
                  <th>Order Status</th>
                  <td>{data.orderStatus}
                  {
                   data.orderStatus!=="Delivered"?
                   <>
                   <br/>
                   <select name="orderstatus" value={orderstatus} onChange={(e)=>setOrderstatus(e.target.value)} id="" className='form-control'>
                    <option value="Order is placed">Order is placed</option>
                    <option value="Order is Packed">Order is Packed</option>
                    <option value="Ready to Dispatch">Ready to Dispatch</option>
                    <option value="Dispatched">Dispatched</option>
                    <option value="Out For Delivery">Out For Delivery</option>
                    <option value="Delivered">Delivered</option>
                   </select>
                   </>:""
                  }                  
                  </td>
                </tr>
                <tr>
                  <th>Payment Mode</th>
                  <td>{data.paymentmode}</td>
                </tr>
                <tr>
                  <th>Payment Status</th>
                  <td>{data.paymentstatus}
                  {
                   data.paymentstatus==="Pending"?
                   <>
                   <br/>
                   <select name="paymentstatus" value={paymentstatus} onChange={(e)=>setSetpaymentstatus(e.target.value)} id="" className='form-control'>
                    <option value="Pending">Pending</option>
                    <option value="Done">Done</option>
                   </select>
                   </>:""
                  }        
                  </td>
                </tr>
                <tr>
                  <th>Subtotal</th>
                  <td>{data.subtotal}</td>
                </tr>
                <tr>
                  <th>Total</th>
                  <td>{data.total}</td>
                </tr>
                <tr>
                  <th>Shipping</th>
                  <td>{data.shipping}</td>
                </tr>
                <tr>
                  <th>Date</th>
                  <td>{data.date}</td>
                </tr>
                {
                  data.orderStatus !== "Delivered" || data.paymentstatus === "Pending" ?
                    <tr>
                      <td>{data.status}{data.status === "Active" ? <button className='btn btn-primary float-right' onClick={updateItem}>Update</button> : ""}</td>
                    </tr> : ""
                }
              </tbody>
            </table>
          </div>
          <h5 className='bg-primary p-2 text-light text-center'>Checkout Products</h5>
          <div className="table-responsive">
            <table className='table'>
              <tbody>
                <tr>
                  <th></th>
                  <th>Name</th>
                  <th>Brand/Color/Size</th>
                  <th>Price</th>
                  <th>Qty</th>
                  <th>Total</th>
                </tr>
                {
                  data.products && data.products.map((item, index) => {
                    return <tr key={index}>
                      <td><a href={`/image/${item.pic}`} target="_blank" rel='noerror'>
                        <img src={`/image/${item.pic}`} alt="" height="80px" width="80px" className='rounded'></img>
                      </a></td>
                      <td>{item.name}</td>
                      <td>{item.brand}/{item.color}/{item.size}</td>
                      <td>&#8377;{item.price}</td>
                      <td>{item.qty}</td>
                      <td>&#8377;{item.total}</td>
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
