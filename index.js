
document.addEventListener("DOMContentLoaded", function () {
  updateTotal();

 
  document.querySelectorAll(".plus").forEach(btn => {
    btn.addEventListener("click", function () {
      const quantityElem = this.parentElement.querySelector(".quantity");
      quantityElem.textContent = parseInt(quantityElem.textContent) + 1;
      updateTotal();
    });
  });

  document.querySelectorAll(".minus").forEach(btn => {
    btn.addEventListener("click", function () {
      const quantityElem = this.parentElement.querySelector(".quantity");
      let currentQty = parseInt(quantityElem.textContent);
      if (currentQty > 1) {
        quantityElem.textContent = currentQty - 1;
        updateTotal();
      }
    });
  });


  document.querySelectorAll(".delete").forEach(btn => {
    btn.addEventListener("click", function () {
      const item = this.closest(".cart-item");
      item.remove();
      updateTotal();
    });
  });

 
  document.querySelectorAll(".heart").forEach(icon => {
    icon.addEventListener("click", function () {
      this.classList.toggle("liked");
    });
  });

  
  function updateTotal() {
    let total = 0;
    document.querySelectorAll(".cart-item").forEach(item => {
      const price = parseFloat(item.querySelector(".price").textContent);
      const quantity = parseInt(item.querySelector(".quantity").textContent);
      total += price * quantity;
    });
    document.querySelector("#total-price").textContent = total.toFixed(2);
  }
});
