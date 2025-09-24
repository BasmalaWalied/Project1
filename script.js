
let products = [
	{
		name:"Cabrera Dining Table",
		price:"$10.000",
		image:"p9.jpg",
		category:"Tables"
	},
	{
		name:"Cabrera Dining Table",
		price:"$10.000",
		image:"p-2.jpg",
		category:"Tables"
	},
	{
		name:"Cabrera Dining Table",
		price:"$10.000",
		image:"p-3.jpg",
		category:"Tables"
	},
	{
		name:"Cabrera Dining Table",
		price:"$10.000",
		image:"p-4.jpg",
		category:"Tables"
	},
	{
		name:"Cabrera Dining Table",
		price:"$10.000",
		image:"p-5.jpg",
		category:"Tables"
	},
	{
		name:"Cabrera Dining Table",
		price:"$10.000",
		image:"p-6.jpg",
		category:"Tables"
	},
	{
		name:"Cabrera Dining Table",
		price:"$10.000",
		image:"p-7.jpg",
		category:"Tables"
	},
	{
		name:"Cabrera Dining Table",
		price:"$10.000",
		image:"p-8.jpg",
		category:"Tables"
	},
	{
		name:"Cabrera Dining Table",
		price:"$10.000",
		image:"p1.jpg",
		category:"Tables"
	},
	{
		name:"Cabrera Dining Table",
		price:"$10.000",
		image:"p2.jpg",
		category:"Tables"
	},
	{
		name:"Cabrera Dining Table",
		price:"$10.000",
		image:"p3.jpg",
		category:"Tables"
	},
	{
		name:"Cabrera Dining Table",
		price:"$10.000",
		image:"p4.jpg",
		category:"Tables"
	},
	{
		name:"Cabrera Dining Table",
		price:"$10.000",
		image:"p5.jpg",
		category:"Tables"
	},
	{
		name:"Cabrera Dining Table",
		price:"$10.000",
		image:"p6.jpg",
		category:"Tables"
	},
	{
		name:"Cabrera Dining Table",
		price:"$10.000",
		image:"p7.jpg",
		category:"Tables"
	},
	{
		name:"Cabrera Dining Table",
		price:"$10.000",
		image:"p8.jpg",
		category:"Tables"
	}
];

let container = document.getElementById ("Product-container");

products.forEach(product => {
	let card = `
	<div class="P_product">
    <img height="260px" src="${product.image}">
    <div class="desc">
    <h5>${product.name}</h5>
    <div class="star">
    <svg width="15px" height="20px" xmlns="http://www.w3.org/2000/svg" class="f-star" viewBox="0 0 512 512"><path d="M394 480a16 16 0 01-9.39-3L256 383.76 127.39 477a16 16 0 01-24.55-18.08L153 310.35 23 221.2a16 16 0 019-29.2h160.38l48.4-148.95a16 16 0 0130.44 0l48.4 149H480a16 16 0 019.05 29.2L359 310.35l50.13 148.53A16 16 0 01394 480z"/></svg>

    <svg width="15px" height="20px" xmlns="http://www.w3.org/2000/svg" class="f-star" viewBox="0 0 512 512"><path d="M394 480a16 16 0 01-9.39-3L256 383.76 127.39 477a16 16 0 01-24.55-18.08L153 310.35 23 221.2a16 16 0 019-29.2h160.38l48.4-148.95a16 16 0 0130.44 0l48.4 149H480a16 16 0 019.05 29.2L359 310.35l50.13 148.53A16 16 0 01394 480z"/></svg>
    			
    <svg width="15px" height="20px" xmlns="http://www.w3.org/2000/svg" class="f-star" viewBox="0 0 512 512"><path d="M394 480a16 16 0 01-9.39-3L256 383.76 127.39 477a16 16 0 01-24.55-18.08L153 310.35 23 221.2a16 16 0 019-29.2h160.38l48.4-148.95a16 16 0 0130.44 0l48.4 149H480a16 16 0 019.05 29.2L359 310.35l50.13 148.53A16 16 0 01394 480z"/></svg>

    <svg width="15px" height="20px" xmlns="http://www.w3.org/2000/svg" class="f-star" viewBox="0 0 512 512"><path d="M394 480a16 16 0 01-9.39-3L256 383.76 127.39 477a16 16 0 01-24.55-18.08L153 310.35 23 221.2a16 16 0 019-29.2h160.38l48.4-148.95a16 16 0 0130.44 0l48.4 149H480a16 16 0 019.05 29.2L359 310.35l50.13 148.53A16 16 0 01394 480z"/></svg>

    <svg width="15px" height="20px" xmlns="http://www.w3.org/2000/svg" class="f-star" viewBox="0 0 512 512"><path d="M394 480a16 16 0 01-9.39-3L256 383.76 127.39 477a16 16 0 01-24.55-18.08L153 310.35 23 221.2a16 16 0 019-29.2h160.38l48.4-148.95a16 16 0 0130.44 0l48.4 149H480a16 16 0 019.05 29.2L359 310.35l50.13 148.53A16 16 0 01394 480z"/></svg>
    </div>
    <h6>${product.price}</h6>
    </div>
   <button type="button" class="add-to-cart">Add to cart</button>
    `;
    container.innerHTML += card;
});
