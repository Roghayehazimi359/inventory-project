// menu
console.log(`
    ===== Inventory Management System =====
    1.	showAllProducts
    2.	showAvailableProducts
    3. sortProductsByPrice
    4.	calcTotalValue
    5. calcProductValue
    6. findExpensiveProduct
    7. findCheapProduct
    8.countProducts
`);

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

function showAllProducts(products){
    for(let product of products){
        console.log(product.category + " : " + product.name )
    }
};
// showAllProducts(products);

function showProductById(id){
    for(let product of products){
        if(id === product.id){
            console.log("name of this product is : " + product.name);
            console.log("and the category of this product is : " + product.category);
        }
    }   
};
// showProductById(2);

function showProductsByCategory(category){
    for(let product of products){
        if(product.category === category){
            console.log(product);
        }
    }
};
// showProductsByCategory("set");

function editProductInfo(id , newName){
    let product;
        for(product of products){
            if(id === product.id){
                product.name = newName ;
            }
        }
    return product;
};
// editProductInfo(3 , "moon");

function addNewProduct(id , name , price , stock , category){
    const newProduct=(
        {   
            id ,
            name ,
            price ,
            stock ,
            category
        }
    );
    if(products.some(product => product.id === id)){
        return "this product already exist . ";
    }
    products.push(newProduct);
    return newProduct;
};
let product = addNewProduct(2 , "greyChamonile" , 300000 , 1 , "set" );
//console.log(product);

function showLastProduct(){
    console.log(products[products.length - 1]);
}
// showLastProduct();

function deleteProductById(id){
    let productIndex = products.findIndex( product => product.id === id );
        if(productIndex !== -1){
            products.splice(productIndex , 1);
        }
        else {
            console.log("Product not found");
        }
};
// deleteProductById(1);

function searchProductsByName(name){
    let lowerName = name.toLocaleLowerCase();
    let searchResult = products.filter(function(item){
        return item.name.toLocaleLowerCase() === lowerName;
    });
    console.log(searchResult);
};
// searchProductsByName("Golden");

function searchProductsByPrice(x){
        let searchPrice = products.filter(function(item){
        return item.price >= x ;
    });
    return searchPrice;
};
// console.log("products with more than 200000 price : ");
// searchProductsByPrice(200000);

function showAvailableProducts(id){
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
// showAvailableProducts(5);

function sortProductsByPrice(){
    let sortedProductsByPrice = [...products].sort( (a , b ) => a.price - b.price );
    sortedProductsByPrice.forEach(product => {
        console.log(product.name + " " + product.category + " : " + product.price);
    });
};
// console.log("sorted products based on price : " );
// sortProductsByPrice();

function sortProductsByName(){
    let sortedProductsByName = [...products].sort( (a , b) => a.name.localeCompare (b.name) );
        sortedProductsByName.forEach(product => {
            console.log(product.name + " " + product.category)
        });
};
// console.log("sorted products based on name : " );
// sortProductsByName();

function calcTotalValue(){
    let totalValue = 0;
        for (let product of products ){
            totalValue += product.price * product.stock ;
        }
    console.log("total value of all products: " + totalValue);
};
// calcTotalValue();

function calcCategoryValue(category){
    let categoryValue = 0 ;
        for(let product of products){
            if(product.category === category){
                categoryValue += product.price * product.stock ;
            }
        }
    console.log("total value of " + category +  " : "  + categoryValue);
};
// calcCategoryValue("bracelet");

function calcProductValue(name , category){
    let productValue = 0 ;
        for(let product of products){
            if(product.name === name && product.category === category ){
                productValue += product.price * product.stock;
            }
        }
    console.log("the value of " + name + " of " + category + "s" + " is : " + productValue );
};
// calcProductValue("bow" , "bracelet");

function findExpensiveProduct(){    
    let maxPrice = 0 ;
    let expensiveProduct ;    
        for(let product of products){
            if(product.price > maxPrice){
                maxPrice = product.price ;
                expensiveProduct = product ;
            }
        };
    return expensiveProduct;
};
// console.log(findExpensiveProduct());

function findCheapProduct(){
    let minPrice = products[0].price ;
    let cheapProduct = products[0]; 
    for(let product of products){
        if(product.price < minPrice){
            minPrice = product.price;
            cheapProduct = product;
        }
    };
    return cheapProduct;
};
// console.log(findCheapProduct());

function countProducts(){
    let totalStock = 0 ;
        for(let i =0 ; i < products.length ; i++){
            totalStock += products[i].stock ;
        };
    console.log( "Quantity of all products : " + totalStock);
};
// countProducts();

function countProductsByCategory(){
    let categories = new Set();
    for (let product of products) {
        categories.add(product.category);
    }
    for(let category of categories){
        let count = 0 ;
        for(let product of products){
            if(product.category === category){
                count ++ ;
            }
        }
        console.log(category + " : " + count);
    }
};
// countProductsByCategory();

function calcAverageProductPrice(){
    let totalPriceOfProducts = 0 ;
    for(let product of products){
        totalPriceOfProducts += product.price;
    }
    console.log(totalPriceOfProducts / products.length);
};
// calcAverageProductPrice();


/* menu */

let x = 8 ;

console.log("the request is : " + x );

switch(x){
    case 1 :
        showAllProducts(products);
        break;
    case 2 :
        showAvailableProducts(5);
        break;
    case 3 :
        console.log("sorted products based on price : " );
        sortProductsByPrice();
        break;
    case 4 :
        calcTotalValue();
        break;
    case 5 :
        calcProductValue("bow" , "bracelet");
        break;
    case 6 :
        console.log(findExpensiveProduct());
        break;
    case 7 :
        console.log(findCheapProduct());
        break;
    case 8 :
        countProducts();
        break;
    default:
        console.log(" not found... ");
};