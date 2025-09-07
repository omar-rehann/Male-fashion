let data = JSON.parse(localStorage.getItem("products")) || [];
let icon = document.querySelector(".sidebar");
let links = document.querySelector(".links");
let up = document.querySelector(".up");
let allbtn = document.querySelectorAll("section .popular button");


//  navbar
icon.onclick = function() {
    links.classList.toggle("active");
    if (icon.classList.contains("fa-bars")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-x");
    } else {
        icon.classList.add("fa-bars");
        icon.classList.remove("fa-x");
    }
};
// scroll button up
window.onscroll = function() {
    if (this.scrollY > 4000) {
        up.style.transition = "5s";

        up.style.display = "block";

    } else {
        up.style.transition = "5s";

        up.style.display = "none";


    }
}
up.onclick = function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    })
};
// start local storage
allbtn.forEach((e) => {
    e.onclick = function() {
        swal("Good job!", "success Product Add To Card", "success");

        let box = e.parentElement.parentElement;
        let product = {
            name_product: box.querySelectorAll(".name h5")[0].textContent,
            matrial_product: box.querySelectorAll(".name h5")[1].textContent,
            img_product: box.querySelector(".image img").src,
            price_product: box.querySelector(".price h4").textContent,
        }
        data.push(product);
        window.localStorage.setItem("products", JSON.stringify(data));
        savedata();

    }

})

function savedata() {
    let tbody = document.querySelector("tbody");
    // tbody.innerHTML = ""; // مسح القديم الأول
    for (let i = 0; i < data.length; i++) {
        let result = `
         <tr>
            <td>${i + 1}</td>
            <td>${data[i].name_product}</td>
            <td>${data[i].price_product}</td>
            <td>${data[i].matrial_product}</td>
            <td><img src="${data[i].img_product}" alt="" width="50"></td>
            <td>
                <button class="btn btn-danger text-light" onclick="deleteItem(${i})">
                    Delete Item
                </button>
            </td>
         </tr>
        `;
        tbody.innerHTML += result;
    }
}

function deleteItem(index) {
    data.splice(index, 1);
    window.localStorage.setItem("products", JSON.stringify(data));
    savedata();
}
savedata();