let products = [
    { id: 1, title: "Backpack", price: 109.95, image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png" },
    { id: 2, title: "Slim Fit T-Shirt", price: 22.3, image: "https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_t.png" },
    { id: 3, title: "Cotton Jacket", price: 55.99, image: "https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_t.png" },
    { id: 4, title: "Casual Slim Fit", price: 15.99, image: "https://fakestoreapi.com/img/71YXzeOuslL._AC_UY879_t.png" },
    { id: 5, title: "Gold Bracelet", price: 695, image: "https://fakestoreapi.com/img/71pWzhdJNwL._AC_UL640_QL65_ML3_t.png" },
    { id: 6, title: "Gold Ring", price: 168, image: "https://fakestoreapi.com/img/61sbMiUnoGL._AC_UL640_QL65_ML3_t.png" },
    { id: 7, title: "Diamond Ring", price: 9.99, image: "https://fakestoreapi.com/img/71YAIFU48IL._AC_UL640_QL65_ML3_t.png" },
    { id: 8, title: "Rose Gold Earrings", price: 10.99, image: "https://fakestoreapi.com/img/51UDEzMJVpL._AC_UL640_QL65_ML3_t.png" },
    { id: 9, title: "WD 2TB Hard Drive", price: 64, image: "https://fakestoreapi.com/img/61IBBVJvSDL._AC_SY879_t.png" },
    { id: 10, title: "SanDisk 1TB SSD", price: 109, image: "https://fakestoreapi.com/img/61U7T1koQqL._AC_SX679_t.png" }
];


// Start container
document.writeln(`<div class="row5">`);

document.writeln(`
<div class="eeda">
    <img src="${products[0].image}">
    <div class="title">${products[0].title}</div>
    <div class="price">$${products[0].price}</div>
</div>
`);

document.writeln(`
<div class="eeda">
    <img src="${products[1].image}">
    <div class="title">${products[1].title}</div>
    <div class="price">$${products[1].price}</div>
</div>
`);

document.writeln(`
<div class="eeda">
    <img src="${products[2].image}">
    <div class="title">${products[2].title}</div>
    <div class="price">$${products[2].price}</div>
</div>
`);

document.writeln(`
<div class="eeda">
    <img src="${products[3].image}">
    <div class="title">${products[3].title}</div>
    <div class="price">$${products[3].price}</div>
</div>
`);

document.writeln(`
<div class="eeda">
    <img src="${products[4].image}">
    <div class="title">${products[4].title}</div>
    <div class="price">$${products[4].price}</div>
</div>
`);

document.writeln(`
<div class="eeda">
    <img src="${products[5].image}">
    <div class="title">${products[5].title}</div>
    <div class="price">$${products[5].price}</div>
</div>
`);

document.writeln(`
<div class="eeda">
    <img src="${products[6].image}">
    <div class="title">${products[6].title}</div>
    <div class="price">$${products[6].price}</div>
</div>
`);

document.writeln(`
<div class="eeda">
    <img src="${products[7].image}">
    <div class="title">${products[7].title}</div>
    <div class="price">$${products[7].price}</div>
</div>
`);

document.writeln(`
<div class="eeda">
    <img src="${products[8].image}">
    <div class="title">${products[8].title}</div>
    <div class="price">$${products[8].price}</div>
</div>
`);

document.writeln(`
<div class="eeda">
    <img src="${products[9].image}">
    <div class="title">${products[9].title}</div>
    <div class="price">$${products[9].price}</div>
</div>
`);

document.writeln(`</div>`);  // close row5
