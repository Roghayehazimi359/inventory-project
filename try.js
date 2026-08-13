
const products = [

    {
        id: 1,
        name: "bow",
        price: 200000,
        stock: 3,
        category: "necklace"
    },

    {
        id: 2,
        name: "snake",
        price: 150000,
        stock: 2,
        category: "necklace"
    },
  
    {
        id: 3,
        name: "star",
        price: 100000,
        stock: 1,
        category: "necklace"
    },

    {
        id: 4,
        name: "bow",
        price: 300000,
        stock: 0,
        category:"earring"
    },
 
    {
        id: 5,
        name: "golden",
        price: 250000,
        stock: 0,
        category:"bracelet"
    },

    {
        id: 6,
        name: "bow",
        price: 250000,
        stock: 1,
        category:"bracelet"
    },

    {
        id: 7,
        name: "star",
        price: 20000,
        stock: 5,
        category:"hairClip"
    },

    {
        id: 8,
        name: "rectangular",
        price: 30000,
        stock: 8,
        category:"hairClip"
    },

    {
        id: 9,
        name: "bow",
        price: 500000,
        stock: 1,
        category:"set"
    },
 
    {
        id: 10,
        name: "goldenChamonile",
        price: 300000,
        stock: 1,
        category:"set"
    },
];




function showProductsAll(products){
    for(let product of products){
        console.log(product.category + " : " + product.name )
    }
};

// showProductsAll(products);



function showProductById(id){
    for(let product of products){
        if(id === product.id){
            console.log("name of this product is : " + product.name);
            console.log("and the category of this product is : " + product.category);
        }
    }   
};

// showProductById(2);



function editProductInfo(id , newName){
    for(let product of products){
        if(id === product.id){
            product.name = newName ;
        }
    }
    return newName;
};

editProductInfo(3 , "roghayeh");



function addNewProduct(){
    products.push(
        {   
            id: 11,
            name: "greyChamonile",
            price: 300000,
            stock: 1,
            category:"set"
        }
    );
};

addNewProduct();



function showLastProduct(){
    console.log(products[products.length - 1]);
}

showLastProduct();



function deleteProductById(id){
    let productIndex = products.findIndex( product => product.id === id );
        if(productIndex !== -1){
            products.splice(productIndex , 1);
        }
        else {
            console.log("Product not found");
        }
};

deleteProductById(1);



function searchProductsByName(name){
    let searchResult = products.filter(function(item){
        return item.name === name;
    });
    console.log(searchResult);
};

searchProductsByName("golden");



function searchProductsByPrice(x){

        let searchPrice = products.filter(function(item){
        return item.price >= x ;
    });

    console.log(searchPrice);

};

console.log("products with more than 200000 price : ");
searchProductsByPrice(200000);



function ShowAvailableProducts(id){
    for(let product of products){ 
        if(product.id === id){
            if(product.stock > 0){
                console.log(" Product is Available ");
            }else{
                console.log(" Product is not Available ");
            }
        return ;

        }
    }
    console.log("Product not found . ");
};

ShowAvailableProducts(5);



function sortProductsByPrice(){

    let sortedProductsByPrice = [...products].sort( (a , b ) => a.price - b.price );

    sortedProductsByPrice.forEach(product => {
        console.log(product.name + " " + product.category + " : " + product.price);
    });

};

console.log("sorted products based on price : " );
sortProductsByPrice();



function sortProductsByName(){

    let sortedProductsByName = [...products].sort( (a , b) => a.name.localeCompare (b.name) );
        sortedProductsByName.forEach(product => {
            console.log(product.name + " " + product.category)
        });
};

console.log("sorted products based on name : " );
sortProductsByName();



function calcTotalValue(){
    let total = 0;
    
        for (let product of products ){
            total += product.price * product.stock ;
        }

    console.log("total value : " + total);
};

calcTotalValue();