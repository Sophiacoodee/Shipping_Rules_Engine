function shippingRules() {
    try {
        let weight = Number(document.getElementById("weight").value);
        let isInternational = document.getElementById("isInternational").value === "true";
        let isUrgent = document.getElementById("isUrgent").value === "true";

        if (isNaN(weight) || weight === 0) {
            throw "Weight ";
        }

        if (weight < 0) {
            throw "Weight ";
        }
        let shippingType = "Standard";
        let extraCost = 0;
        if (weight > 10) {
            extraCost += 2;
        }
        if (isInternational) {
            shippingType = "International";
            extraCost += 3;
        }
        if (isUrgent) {
            shippingType = "Priority";
        }
        document.getElementById("result").textContent =
            "Shipping Type: " + shippingType + " | Extra Cost: $" + extraCost;

    } catch (error) {
        document.getElementById("result").textContent = error + "error";
    }
}