const cart = require('./cart.js');

 //POSITIVE TEST CASE
describe("addItem", function() {
   test("should add an item to an empty array by the quantity",
function() {
       expect(cart.addItem(cart.shoppingCart,"product", 2)).toBe(['product', 'product']);
   });
//NEGATIVE TEST CASE
   test("should throw an Error if there is no product entered",
function() {
       expect(cart.addItem(cart.shoppingCart, "", 2)).toThrow("No item selected. Nothing was added to cart.");
   });
//EDGE TEST CASE
   test("should return a message saying nothing was added to cart",
function() {
       expect(cart.addItem(cart.shoppingCart, "product", 0)).toBe(`Quantity is 0. No items were added.`);
   });
});

//POSITIVE TEST CASE
describe("removeItem", function() {
   test("should remove items specified regardless of quantity",
function() {
       expect(cart.removeItem(cart.partialCart, "flour")).toBe(['eggs', 'milk']);
   });
//NEGATIVE TEST CASE
   test("should log a message saying item not in cart", 
function() {
       expect(cart.removeItem(cart.shoppingCart, "stuff")).toBe("Item not in cart. Nothing was removed.");
   });
//EDGE TEST CASE
   test("should remove the last item from cart",
function() {
       expect(cart.removeItem(cart.shoppingCart)).toBe(['eggs', 'flour']);
   });
});


//POSITIVE TEST CASE
describe("getTotalItems", function() {
   test("should return the number of items in cart",
function () {
       expect(cart.getTotalItems(cart.fullCart)).toBe(`There are`, cart.fullCart.length, `items in your shopping cart!`);
   });
//NEGATIVE TEST CASE
   test("should return a message if no items are in cart",
function () {
       expect(cart.getTotalItems(cart.shoppingCart)).toBe(`There are no items in your cart.`);
   });
//EDGE TEST CASE
   test("should return a message saying mx items allowed",
function () {
       expect(cart.getTotalItems(cart.overFullCart)).toBe(`Maximum Exceeded. Only 10 items allowed in cart.`);
   });
});