let productdiv = document.querySelector('#right');  
let categorylistdiv=document.querySelector('#catlist');
let allcat=[];
let displayproduct = async (allcheckcat=[]) => {
    productdiv.innerHTML = ''; 
    console.log(allcheckcat);

    let product = await fetch('https://fakestoreapi.com/products');
    let finalproduct = await product.json();

    finalproduct.forEach(element => {
        

        if(! allcat.includes(element.category)){
            
            categorylistdiv.innerHTML +=`  <label >
                <input type="checkbox"onclick='categoryfilter()' value="${element.category}"> ${element.category}
            </label>`
            allcat.push(element.category);
        }

        if(allcheckcat.length==0){
            allcheckcat=allcat;
        }
        if(allcheckcat.includes(element.category))

        productdiv.innerHTML += `
        <div class="product">
            <img src="${element.image}" alt="${element.title}" width="100">
            <P>${element.category} </p>
            <p>${element.price} PKR ${element.rating.rate}</p>
            <p>${element.title}</p>
        </div>`;
    });
}

displayproduct();

let categoryfilter = () => {
    let checkinput = document.querySelectorAll("input[type='checkbox']");
    let checkdata = [];

    checkinput.forEach((e) => {
        if (e.checked) {
            checkdata.push(e.value);
        }
    });

    displayproduct(checkdata);
};
