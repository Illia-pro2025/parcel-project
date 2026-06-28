// import { multi, div,polina } from "./js/myModule";
// console.log(multi(5, 6));
// console.log(div(6, 7));
// console.log(polina)
import Handlebars from "handlebars";
import productTemplate from "./template/products.hbs";
import userTemplate from "./template/user.hbs";

const container = document.querySelector(".container");
const userContainer = document.querySelector(".user-container");

const user = {
  name: "Polina",
  age: 25,
  email: "polina@example.com",
};

const products = [
  {
    title: "MacBook Air",
    price: 52000,
    image: "https://picsum.photos/300?1",
  },
  {
    title: "iPhone",
    price: 42000,
    image: "https://picsum.photos/300?2",
  },
  {
    title: "iPad",
    price: 31000,
    image: "https://picsum.photos/300?3",
  },
];

const template = productTemplate(products);
container.innerHTML = template;

const userHtml = userTemplate(user);
userContainer.innerHTML = userHtml;
