const body = document.getElementById('body');
const products = Array.from(body
                .firstElementChild
                .nextElementSibling
                .firstElementChild
                .firstElementChild
                .nextElementSibling
                .children);

const cart = body 
                .firstElementChild
                .nextElementSibling
                .firstElementChild
                .nextElementSibling;
                


products.forEach((product) =>{
    product.addEventListener('click', ()=>{

        const div = document.createElement('div');
        const productName = document.createElement('h6');

        productName.innerText = product 
                            .firstElementChild
                            .innerText
        console.log( product 
                    .firstElementChild
                    .innerText)

        
        div.classList.add('bg-blue-500', 'p-10');
        div.append(productName);
        console.log(div);

        cart.append(div);

    });
})

body
header - first
nextElement

nextElement
