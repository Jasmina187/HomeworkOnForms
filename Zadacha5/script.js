
const submitBtn = document.querySelector('input[type="submit"]');
function calculatePizzaPrice(event) {
    event.preventDefault(); 
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();

    if (!name || !email) {
        alert("Моля, въведете име и имейл!");
        return;
    }
    const selectedPizza = document.querySelector('input[name="pizza"]:checked');
    if (!selectedPizza) {
        alert("Моля, изберете вид пица!");
        return;
    }

    const basePrice = parseInt(selectedPizza.value, 10);
    const sizePrice = parseInt(document.getElementById("pizzaSize").value, 10);
    const quantity = parseInt(document.getElementById("countOfPizzas").value, 10) || 1;

    const total = (basePrice + sizePrice) * quantity;

    alert(`Здравей, ${name}! Общата цена на поръчката е ${total} лв.`);
}
submitBtn.addEventListener("click", calculatePizzaPrice);





