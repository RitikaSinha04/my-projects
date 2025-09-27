import React, { useEffect, useState } from 'react';
import SideBar from '../SideBar';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getProduct, deletProduct } from '../../../Store/ActionCreators/ProductcategoryActionCreators'

export default function AdminProduct() {
  var [data, setData] = useState([])
  //var stateData = useSelector((state) => state.ProductStateData)
  var stateData = useSelector((state) => state.ProductStateData)

  var dispatch = useDispatch()
  function getAPIData() {
    dispatch(getProduct())

    if (stateData.length) {
      setData(stateData.slice(1).reverse())
    }

  }

  function deleteItem(id) {
    if (window.confirm("Sure,You want to Delete record")) {
      dispatch(deletProduct({ id: id }))
      getAPIData()
    }

  }
  useEffect(() => {
    getAPIData()

  }, [stateData.length])
  return (
    <div className='container-fluid-my-3'>
      <div className="row">
        <div className="col-md-2">
          <SideBar />
        </div>
        <div className="col-md-10">
          {/* Main content */}
          <h5 className='bg-primary p-2 text-light rounded text-center'>Product <Link to="/admin-add-Product" className='fa fa-plus text-light float-right'></Link>  </h5>
          <div className="table-responsive">
            <table className='table table-bordered'>
              <tbody>
                <tr>
                  <th>ID</th>
                  <th>NAME</th>
                  <th>category </th>
                  <th> color/size </th>
                  <th> price</th>
                  <th> stock</th>
                   </tr>
                {
                  data.map((item, index) => {
                    return <tr key={index}>
                      <td>{item.id}</td>
                      <td>{item.name}</td>
                      <td>{item.maincategory}/{item.subcategory}/{item.brand}</td>
                      <td>{item.color}/{item.size}</td>
                      <td><del className='text-danger'> &#8377;{item.baseprice}</del> &#8377;{item.finalprice}<span className='text-success'>{item.discount} % of</span></td>
                      <td>{item.stock}</td>
                      <td><a href={`/image/${item.pic1}`} rel="noreferre" target='_blank'><img src={`/image/${item.pic1}`} height="60px" width="100px" alt="" /></a></td>
                      <td><a href={`/image/${item.pic2}`} rel="noreferre" target='_blank'><img src={`/image/${item.pic2}`} height="60px" width="100px" alt="" /></a></td>
                      <td><a href={`/image/${item.pic3}`} rel="noreferre" target='_blank'><img src={`/image/${item.pic3}`} height="60px" width="100px" alt="" /></a></td>
                      <td><a href={`/image/${item.pic4}`} rel="noreferre" target='_blank'><img src={`/image/${item.pic4}`} height="60px" width="100px" alt="" /></a></td>

                      <td> <Link to={`/admin-update-product/${item.id}`}>
                        <span className='fa fa-edit' title='Edit'></span>
                      </Link>
                      </td>

                      <td><button className='btn text-primary' onClick={() => deleteItem(item.id)}>
                        <span className='fa fa-trash' title='Delete'></span>
                      </button>
                      </td>
                      {/* <td> <lik to={`/admin-update-Product/${+item.id}`}><li className='fa fa-edit' title='Edit'></li></lik></td> */}
                    </tr>

                  })
                }
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}