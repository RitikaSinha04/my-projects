import React, { useEffect, useState } from 'react';
import SideBar from '../SideBar';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getMaincategory, deletMaincategory } from '../../../Store/ActionCreators/MaincategoryActionCreators'//'../../Store/ActionCreators/MaincategoryActionCreators'

export default function AdminMaincategory() {
var [data, setData] = useState([])
//var stateData = useSelector((state) => state.MaincategoryStateData)
var stateData = useSelector((state) => state.MaincategoryStateData)

var dispatch = useDispatch()
function getAPIData() {
  dispatch(getMaincategory())
 
  if (stateData.length) {
    setData(stateData.slice(1).reverse())
  }

}

function deleteItem(id){
  if(window.confirm("Sure,You want to Delete record"));
  dispatch(deletMaincategory({id:id}))
  getAPIData()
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
        <h5 className='bg-primary p-2 text-light rounded text-center'>Maincategory <Link to="/admin-add-maincategory" className='fa fa-plus text-light float-right'></Link>  </h5>
        <div className="table-responsive">
          <table className='table table-bordered'>
            <tbody>
              <tr>
                <th>ID</th>
                <th>NAME</th>
                <th> </th>
                <th></th>
              </tr>
              {
                data.map((item, index) => {
                  return <tr key={index}>
                    <td>{item.id}</td>
                    <td>{item.name}</td>
                    <td>
                      <Link to={`/admin-update-maincategory/${item.id}`}>
                        <span className='fa fa-edit' title='Edit'></span>
                      </Link>
                    </td>
                    <td>
                      <button className='btn text-primary' onClick={() => deleteItem(item.id)}>
                        <span className='fa fa-trash' title='Delete'></span>
                      </button>
                    </td>
                    {/* <td> <lik to={`/admin-update-maincategory/${+item.id}`}><li className='fa fa-edit' title='Edit'></li></lik></td> */}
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