let value: any = "Hello";

value = 5;
value = true;
value = {
    username: "Bogdan"
};

let value2: any = "User";
console.log(value2.toFixed(2));

const formatPrice = (price: unknown)=> {
    if(typeof price === "number") {
        return `${price.toFixed(2)} EUR`
    }
}

formatPrice(125);
formatPrice("125");