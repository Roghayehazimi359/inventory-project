
// ایجاد آرایه محصولات


const products = [

// ایجاد آبجکت برای هر محصول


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
/*
// نمایش اسم همه محصولات 

for ( let i = 0 ; i < products.length ; i ++ ){

    
console.log(products[i].name);
}

//نمایش همه اطلاعات یک محصول 

console.log(products[0]);

*/

// ویرایش اطلاعات محصول

products[0].price = 300000;

// console.log(products[0]);


// افزودن محصول جدید 

products.push(

    {
        
        id: 11,
        name: "greyChamonile",
        price: 300000,
        stock: 1,
        category:"set"

    }
);

/*

// نمایش آیتم آخر 

console.log(products[products.length - 1]);

*/



// حذف محصول بر اساس آیدی


let productIndex = products.findIndex( product => product.id === 11 ) ; 

if(productIndex !== -1){
    
products.splice(productIndex , 1 );

} else {
    console.log("Product not found");
}








// حذف محصول بر اساس اسم 


let productName = products.findIndex( product => product.name === "goldenChamonile");

if(productName !== -1){

products.splice(productName , 1);
}else {
    console.log("Product not found");
}


for ( let i = 0 ; i < products.length ; i ++ ){
    console.log (products[i])
};





// جست و جوی محصول 

let searchName = products.filter(function(item){

    return item.category === "necklace";


});

console.log(searchName);


// جست و جو بر اساس قیمت محصولات

let searchPrice = products.filter(function(item){

    return item.price >= 150000 ;

});

console.log(searchPrice);



// نمایش محصولات موجود 

products.forEach(product =>  {

    if (product.stock > 0){

        console.log(product.name)

    }
    else{
        console.log(product.name)
    }
});



// مرتب سازی بر اساس قیمت و نشان دادن بر اساس ویژگی مشخص

let sortingPrice = [...products].sort( (a , b ) => a.price - b.price );

sortingPrice.forEach(product => {

    console.log(product.id)

});

// مرتب سازی براساس حروف الفبا

let sortingNames = [...products].sort( (a , b) => a.name.localeCompare (b.name) );

sortingNames.forEach(product => {

    console.log(product.name)

})

// محاسبه ارزش کل انبار
let total = 0;

for ( let product of products ){
    total += product.price * product.stock ;
}

console.log("total : " + total);

// محاسبه ارزش دسته بندی خاصی از محصولات 

let totalC = 0;

let categoryToSearch = "necklace";

    for(let product of products){

        if(product.category === categoryToSearch ){
            totalC += product.price * product.stock ;
        }
    };

console.log("total of category : " + totalC);

// محاسبه ارزش یه محصول خاص

let totalN = 0 ;

let nameToSearch = "bow" ;

for (let product of products){

    if(product.name === nameToSearch ){
        totalN += product.price * product.stock;
    }
};

console.log("total of bow : " + totalN );

// پیدا کردن گران ترین محصول و نمایش تمام اطلاعات آن 

let maxPrice = 0 ;
let maxProduct ;


for(let product of products){

    if(product.price > maxPrice){

        maxPrice = product.price ;
        maxProduct = product ;
    }
};
console.log(maxProduct);

// پیدا کردن ارزان ترین محصول و نمایش تمام اطلاعات آن 

let minPrice = products[0].price ;
let minProduct = products[0];

for(let product of products){
    if(product.price < minPrice){

        minPrice = product.price;
        minProduct = product;
    }
};

console.log(minProduct);

// شمارش محصولات 

let totalStock = 0 ;

for(let i =0 ; i < products.length ; i++){

    totalStock += products[i].stock ;

};

console.log(totalStock);