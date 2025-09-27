
export async function createServices(action) {
  //"service req",action);
  var response = await fetch("http://localhost:8001/product", {
    method: "post",
    headers: {
      "content-type": "application/json"

    },
    body: JSON.stringify(action.payload)

  })
  response = await response.json()
  return response
}

export async function getServices(action) {
  var response = await fetch("http://localhost:8001/product", {
    method: "get",
    headers: {
      "content-type": "applicaton/json"
    },
  }
  )
  response = await response.json()
  return response
} 
//export async function updateServices(action) {
//   var response = await fetch("http://localhost:8001/product" + action.payload.id, {
//     method: "put",
//     headers: {
//       "content-type": "applicaton/json"
//     },
//     body: JSON.stringify(action.payload)
//   }
//   )
//   response = await response.json()
//   return response
// }


export async function updateServices(action) {
  var response = await fetch("http://localhost:8001/product/"+action.payload.id, {
      method: "put",
      headers: {
          "content-type": "application/json"

      },
      body: JSON.stringify(action.payload)

  })
  response = await response.json()
  return  response
}

export async function deleteServices(action) {
  var response = await fetch("http://localhost:8001/product/"+action.payload.id, {
      method: "delete",
      headers: {
          "content-type": "application/json"

      }

  })

  response= await response.json()
  return response
}