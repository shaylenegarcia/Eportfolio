// template_nk4x7vl
// service_o9yjxxg
// uyuGE0MCtZTQZfSRY

function contact(event) {
  event.preventDefault();
  const loading = document.querySelector(".modal__overlay--loading");
  const success = document.querySelector(".modal__overlay--success");
  loading.classList += " modal__overlay--visible";
  emailjs
    .sendForm(
      "service_o9yjxxg",
      "template_nk4x7vl",
      event.target,
      "uyuGE0MCtZTQZfSRY",
    )
    .then(() => {
      loading.classList.remove("modal__overlay--visible");
      success.classList += " modal__overlay--visible";
    })
    .catch(() => {
      loading.classList.remove("modal__overlay--visible");
      alert(
        "The email service is temporarily unavailable. Please contact me directly at shaylenegarcia.dev@gmail.com",
      );
    });
}

let isModalOpen = false;

function toggleModal() {
      
   if (isModalOpen) {
      isModalOpen = false;
      return document.body.classList.remove("modal--open)");
   }
  
   isModalOpen = true;
   document.body.classList += " modal--open";
}