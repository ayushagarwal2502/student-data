

let apiData=[];

async function getData() {
  let response = await fetch('https://gist.githubusercontent.com/harsh3195/b441881e0020817b84e34d27ba448418/raw/c4fde6f42310987a54ae1bc3d9b8bfbafac15617/demo-json-data.json')
    apiData= await response.json();
  
console.log(apiData);
     tableData(apiData);
}

function tableData(element){

  const tbody = document.querySelector('#tableStart');
  tbody.innerHTML = element.map(item => `
    <tr>
      <td>${item.id}</td>
      <td>${`<img src="${item.img_src}" alt="User Avatar">`+item.first_name+" "+item.last_name}</td>
        <td>${item.gender}</td>
       <td>${item.class}</td>
        <td>${item.marks}</td>
           <td>${item.passing  ? "Passing":"Failed"}</td>
            <td>${item.email}</td>
    </tr>
  `).join('');

}
let value1=document.getElementById("search");

function myFunction(){
  const searchValue = value1.value.toLowerCase();
  console.log(value1.value);
  const filtered = apiData.filter(item =>
  item.first_name.toLowerCase() === searchValue ||
   item.email.toLowerCase() === searchValue ||
  item.last_name.toLowerCase() === searchValue
  )
       tableData(filtered);
}

value1.addEventListener("keydown", function (event) {
  // If event.code was "Enter", then display text
    if (event.code === "Enter") {
      myFunction();
    }
  });

  function sortingA(){
   const filterData= apiData.toSorted((a, b) => a.first_name.localeCompare(b.first_name));
 
    tableData(filterData);

  }
  function sortingZ(){
    const filterData= apiData.toSorted((a,b) => b.first_name.localeCompare(a.first_name));
  
     tableData(filterData);
 
   }

   function sortingByMarks(){
    const filterData= apiData.toSorted((a,b) =>  a.marks - b.marks);
  
    tableData(filterData);

   }
   function sortByPassing(){
    const filterData= apiData.filter(item => item.passing) ;
  
    tableData(filterData);
   }
   function sortByClass(){
    const filterData= apiData.toSorted((a,b) =>  a.class - b.class);
  
    tableData(filterData);
   }
   function sortByGender(){
    const filterData= apiData.toSorted((a,b) =>  a.gender.localeCompare(b.gender) );
  
    tableData(filterData);
   }

getData();
