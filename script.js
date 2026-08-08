
// ایجاد آرایه محصولات


let products = [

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
        category:"earing"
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
        price: 1,
        stock: 500000,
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

// نمایش اسم همه محصولات 

for ( let i = 0 ; i < products.length ; i ++ ){

    
console.log(products[i].name);
}

//نمایش همه اطلاعات یک محصول 

console.log(products[0]);

// ویرایش اطلاعات محصول

products[0].price = 300000;

console.log(products[0]);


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

// نمایش آیتم آخر 

console.log(products[products.length - 1]);

