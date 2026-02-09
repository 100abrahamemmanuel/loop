let url = 'https://beegee-backend-1.onrender.com/api';


function fetchProductsEvery30s() {
  
  console.log("Fetching products...");  
  axios
    .post(`${url}/v1/products/category/?search=cap`, {
      
    })
    .then(res => {
      filteredItems = res.data.products;
      console.log(`renderItems();`);
    })
    .catch(err => {

      if (err.response?.data) {
        if (err.response.status === 401 || err.response.status === 404) {
          alert(err.response.data.msg || 'An error occurred. Please try again.');
        } else if (err.response.status === 400) {
          alert(err.response.data.msg);
        } else {
          alert(err.response.data?.msg || 'Something went wrong, pls ensure your credentials are correct');
        }
      } else {
        alert('Network error. Please check your connection.');
      }
    });
}

// 🚀 run immediately
fetchProductsEvery30s();

// 🔁 then repeat every 30 seconds
setInterval(fetchProductsEvery30s, 10000);