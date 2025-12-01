const products = [
    { id: 1, name: "Stylo", price: 5 },
    { id: 2, name: "Cahier", price: 20 },
    { id: 3, name: "Règle", price: 10 }
];

const rech = document.querySelectorAll(".card-title");
const btn = document.getElementById("addBtn");
const productList = document.querySelector(".card-body")


function displayProducts(products) {
    productList.innerHTML = ""
    products.forEach((pro) => {
        const div = document.createElement('div');

        div.innerHTML += `
            <h1> Nom produit ${pro.name}</h1>
            <p>prix ${pro.price}</p>`
        productList.append(div);
    });


}
displayProducts()



btn.addEventListener("click", ajouteproduit)

function ajouteproduit(displayProducts) {
    const obj = {
        id: products.id.value,
        name: products.name.value,
        price: products.price.value

    }

    products.push(obj)
    displayProducts()
}
const inputs = document.getElementById("searchInput");
inputs.addEventListener("input", filtre)

function fitre(displayProducts) {
    const filtred = products.filter(pro => {
        pro.name = inputs.value;

    })
    displayProducts(filtred)
}