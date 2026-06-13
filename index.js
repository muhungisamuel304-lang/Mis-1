async function fetchdata(url) {
    try{
        const response = await fetch(`http://localhost:3000/${url}`);
        const data = await response.json();
        return data;
    }
    catch(error){
        console.log(`error${error}`)
    }
}
fetchdata();
(async () => {
    const data = await fetchdata('data');
    console.log(data);
})
();

function fetchdata(url) {
  return fetch(`http://localhost:3000/${url}`)
    .then(response => {
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.json();
    })
    .catch(error => {
      console.log(`error ${error}`);
    });
}
