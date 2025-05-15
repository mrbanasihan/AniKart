const needle = require('needle');

const baseUrl = 'http://localhost:5000';


// Sign up

async function signup() {
    const user = {
        firstName: 'Juan',
        middleName: 'T',
        lastName: 'Santos',
        email: 'juan.santos@gmail.com',
        password: 'P@ssword123',
        userType: ''
    };
    const res = await needle('post', `${baseUrl}/signup`, user, { json: true });
    console.log('Signup:', res.body);
}

async function login() {
    const user = {
        email: 'juan.santos@gmail.com',
        password: 'P@ssword123',
    }
    const res = await needle('post', `${baseUrl}/login`, user, { json: true });
    console.log('Login:', res.body);
}

async function getProducts() {
    const res = await needle('get', `${baseUrl}/products`);
    console.log('Products:', res.body);
}

async function addProduct() {
    const product = {
        name: 'Ribeye Steak',
        description: 'Beef',
        type: 2,
        price: 1189,
        quantity: 7,
        image: 'https://thesageapron.com/wp-content/uploads/2022/07/Grilled-Ribeye-7.jpg'
    };
    const res = await needle('post', `${baseUrl}/products`, product, { json: true });
    console.log('Add product:', res.body);
}

async function editProduct() {
    const id = "6825a0bfd5d1a6d9b99d756e";
    const product = {
        name: "Steak",
        description: "ribeye",
        type: 1,
        price: 3000,
        quantity: 9
    }
    const res = await needle('put', `${baseUrl}/products/${id}`, product, { json: true });
    console.log('Update product:', res.body);
}

async function deleteProduct() {
    const product = {
        id: "6825a0bfd5d1a6d9b99d756e"
    }
    const res = await needle('delete', `${baseUrl}/products/${product.id}`, { json: true });
    console.log('Delete product:', res.body);
}

async function getAllUsers() {
    const res = await needle('get', `${baseUrl}/find-all`, { json: true });
    console.log('Users:', res.body);
}

async function getAllCustomers() {
    const res = await needle('get', `${baseUrl}/customers`, { json: true });
    console.log('Customers:', res.body);
}

async function run() {
    await signup();
    await login();
    await getProducts();
    await addProduct();
    await editProduct();
    await deleteProduct();
    await getAllUsers();
    await getAllCustomers();
}


run();