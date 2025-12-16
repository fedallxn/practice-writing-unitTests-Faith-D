const shoppingCart = [];
const fullCart = ['eggs', 'flour', 'butter', 'sugar', 'sugar', 'chocolate chips', 'milk', 'milk', 'soda', 'cereal'];
const partialCart = ['eggs', 'flour', 'milk'];
const overFullCart = ['eggs', 'flour', 'butter', 'sugar', 'sugar', 'chocolate chips', 'milk', 'milk', 'soda', 'cereal', 'bread'];

function addItem(cart, item, quantity) {
    if (!item || item === "") {
        throw new Error("No item selected. Nothing was added to cart.");
    } else if (quantity < 0) {
        throw new Error("Invalid quantity. Quantity must be greater than or equal to 0.");
    } else if (quantity === 0) {
        console.log(`Quantity is 0. No items were added.`);
    } else {
        for (let i = 0; i < quantity; i++) {
            cart.push(item);
        }
    } return console.log(cart);
};

//addItem(shoppingCart, "eggs", 2);
//addItem(shoppingCart, "flour", 3);
//console.log(shoppingCart);

function removeItem(cart, item) {
    const index = cart.indexOf(item);
    if (!cart.includes(item)) {
        console.log("Item not in cart. Nothing was removed.");
    } else if (index > -1) {
        cart.splice(index);
    } console.log(cart);
};

//removeItem(shoppingCart, "flour");
//console.log(shoppingCart);

function getTotalItems(cart) {
  const MAX_ITEMS = 10;
  if (cart.length === 0) { 
    console.log(`There are no items in your cart.`);
  } else if (cart.length > MAX_ITEMS) {
    console.log(`Maximum Exceeded. Only 10 items allowed in cart.`); 
  } else {
    console.log(`There are`, cart.length, `items in your shopping cart!`);
  }
};

//getTotalItems(shoppingCart);

module.exports = {shoppingCart, fullCart, partialCart, overFullCart, addItem, removeItem, getTotalItems};