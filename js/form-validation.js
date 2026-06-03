const form = document.getElementById("ownerForm");
const modal = document.getElementById("successModal");
const closeModal = document.getElementById("closeModal");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  if (!form.checkValidity()) {/*проверка заполнения формы*/
    form.reportValidity();/*показать стандартные сообщения об ошибках для незаполненных полей*/
    return;
  }

  modal.classList.add("show");
  form.reset();/*сброс формы после успешной отправки*/
});

closeModal.addEventListener("click", () => {/*добавляем обработчик события клика на кнопку закрытия модального окна*/
  modal.classList.remove("show");
});

const checkboxInputs = document.querySelectorAll(".checkbox-group input");
const radioInputs = document.querySelectorAll(".radio-group input");

function updateLabelState(input) {
  const label = input.closest("label");/*находим ближайший родительский элемент label для данного input*/
  if (!label) return;
  label.classList.toggle("selected", input.checked);/*добавляем класс selected, если input выбран, и удаляем его, если input не выбран*/
}

checkboxInputs.forEach((input) => {
  updateLabelState(input);
  input.addEventListener("change", () => updateLabelState(input));
});

radioInputs.forEach((input) => {
  updateLabelState(input);
  input.addEventListener("change", () => {updateLabelState(input);
  });
});

