let users = [
  {
    id: 1,
    name: "Nguyen Van An",
    tel: "0901234567",
    email: "nguyenvanan@email.com",
  },
  {
    id: 2,
    name: "Nguyen Van An",
    tel: "0901234567",
    email: "nguyenvanan@email.com",
  },
  {
    id: 3,
    name: "Nguyen Van An",
    tel: "0901234567",
    email: "nguyenvanan@email.com",
  },
  {
    id: 4,
    name: "Nguyen Van An",
    tel: "0901234567",
    email: "nguyenvanan@email.com",
  },
  {
    id: 5,
    name: "Nguyen Van An",
    tel: "0901234567",
    email: "nguyenvanan@email.com",
  },
];

let contactTBodyElement = document.querySelector("#contact-tbody");
let nameInput = document.querySelector("#contact-name");
let phoneInput = document.querySelector("#contact-phone");
let emailInput = document.querySelector("#contact-email");
let btnUpdate = document.querySelector(".btn-add");

document
  .querySelector("#contact-form")
  .addEventListener("submit", (e) => e.preventDefault());

let renderData = () => {
  let dataHTML = "";
  users.forEach((user, index) => {
    dataHTML += `
    <tr>
                <td>${user.id}</td>
                <td>${user.name}</td>
                <td>${user.tel}</td>
                <td>${user.email}</td>
                <td>
                  <div class="action-buttons">
                    <button onclick="handleUpdate(${index})" class="btn-edit">Sửa</button>
                    <button onclick="handleDelete(${index})" class="btn-delete">Xóa</button>
                  </div>
                </td>
              </tr>
    `;
  });
  contactTBodyElement.innerHTML = dataHTML;
};

let oldName;

let handleUpdate = (index) => {
  btnUpdate.textContent = "Cap Nhat";
  nameInput.value = users[index].name;
  oldName = users[index].name;
  phoneInput.value = users[index].tel;
  emailInput.value = users[index].email;

  renderData();
};

btnUpdate.addEventListener("click", () => {
  let index = users.findIndex((user) => user.name === oldName);
  

  users[index].name = nameInput.value;
  users[index].tel = phoneInput.value;
  users[index].email = emailInput.value;

  renderData();
});

let handleDelete = (index) => {
  users.splice(index, 1);
  renderData();
};

renderData();
