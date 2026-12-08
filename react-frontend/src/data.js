// All the website text lives here.
// To change content, edit this file (later, this data can come from Strapi instead).

import read from "./assets/read.jpg";
import read2 from "./assets/read2.png";
import web from "./assets/web.jpg";
import brand from "./assets/brand.jpg";
import product from "./assets/product.png";
import lux from "./assets/lux.jpg";
import man2 from "./assets/man2.png";

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Resume", href: "#resume" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export const socialLinks = [
  { icon: "fa-brands fa-x-twitter", href: "#", label: "X (Twitter)" },
  { icon: "fa-brands fa-facebook", href: "#", label: "Facebook" },
  { icon: "fa-brands fa-instagram", href: "#", label: "Instagram" },
  { icon: "fa-brands fa-linkedin", href: "#", label: "LinkedIn" },
];

export const home = {
  title: "Crafting Digital Experiences with Passion",
  text: "Transforming ideas into elegant solutions through creative design and innovative development",
  image: read,
  numbers: [
    { value: "5+", label: "Years Experience" },
    { value: "100+", label: "Projects Completed" },
    { value: "50+", label: "Happy Clients" },
  ],
};

export const about = {
  subTitle:
    "Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur vel illum qui dolorem",
  image: read2,
  heading: "UI/UX Designer & Web Developer",
  greyText:
    "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.",
  blackText: "Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet",
  info: [
    { label: "Name", value: "Eliot Johnson" },
    { label: "Phone", value: "+123 456 7890" },
    { label: "Age", value: "26 Years" },
    { label: "Email", value: "email@example.com" },
    { label: "Occupation", value: "Lorem Engineer" },
    { label: "Nationality", value: "Ipsum" },
  ],
  signName: "Eliot Johnson",
  signText: "Adipiscing Elit, Lorem Ipsum",
};

export const skills = [
  { name: "HTML", text: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem.", percent: 90 },
  { name: "CSS", text: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur.", percent: 90 },
  { name: "JavaScript", text: "Neque porro quisquam est qui dolorem ipsum quia dolor.", percent: 80 },
  { name: "Photoshop", text: "Quis autem vel eum iure reprehenderit qui in ea voluptate.", percent: 55 },
];

export const resume = {
  subTitle:
    "Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur vel illum qui dolorem",
  workText:
    "Maecenas tempus tellus eget condimentum rhoncus sem quam semper libero sit amet adipiscing sem neque sed ipsum.",
  work: [
    {
      place: "Etiam Industries",
      date: "Jun, 2023 - Current",
      role: "Project Lead",
      text: "Quia nobis sequi est occaecati aut. Repudiandae et iusto quae reiciendis et quis Eius vel ratione eius unde vitae rerum voluptates asperiores voluptatem Earum molestiae consequatur neque etlon sader mart dila",
    },
    {
      place: "Nullam Corp",
      date: "2019 - 2023",
      role: "Senior graphic design specialist",
      text: "Curabitur ullamcorper ultricies nisi nam eget dui etiam rhoncus maecenas tempus.",
      points: [
        "Lead in the design, development, and implementation of the graphic, layout, and production communication materials",
        "Delegate tasks to the 7 members of the design team and provide counsel on all aspects of the project.",
        "Supervise the assessment of all graphic materials in order to ensure quality and accuracy of the design",
        "Oversee the efficient use of production project budgets ranging from $2,000 - $25,000",
      ],
    },
    {
      place: "Stepping Stone Ltd.",
      date: "2015-2019",
      role: "Graphic design specialist",
      text: "Curabitur ullamcorper ultricies nisi nam eget dui etiam rhoncus maecenas tempus.",
    },
  ],
  educationText:
    "Maecenas tempus tellus eget condimentum rhoncus sem quam semper libero sit amet adipiscing.",
  education: [
    {
      place: "Vestibulum University",
      date: "2017-2019",
      role: "Diploma in Consequat",
      text: "Curabitur ullamcorper ultricies nisi nam eget dui etiam rhoncus maecenas tempus.",
    },
    {
      place: "Nullam Corp",
      date: "2019 - 2023",
      role: "Master of Fine Arts & Graphic Design",
      text: "Curabitur ullamcorper ultricies nisi nam eget dui etiam rhoncus maecenas tempus.",
    },
    {
      place: "Vestibulum University",
      date: "2015-2019",
      role: "Bachelor of Fine Arts & Graphic Design",
      text: "Curabitur ullamcorper ultricies nisi nam eget dui etiam rhoncus maecenas tempus.",
    },
  ],
};

export const portfolio = {
  subTitle:
    "Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur vel illum qui dolorem",
  filters: ["All Work", "Web Design", "Graphics", "Motion", "Branding"],
  works: [
    { category: "Web Design", title: "Modern Dashboard Interface", text: "Maecenas faucibus mollis interdum sed posuere consectetur est at lobortis.", image: web },
    { category: "Graphics", title: "Creative Brand Identity", text: "Vestibulum id ligula porta felis euismod semper at vulputate.", image: brand },
    { category: "Motion", title: "Product Animation Reel", text: "Donec ullamcorper nulla non metus auctor fringilla dapibus.", image: product },
    { category: "Branding", title: "Luxury Brand Package", text: "Aenean lacinia bibendum nulla sed consectetur elit.", image: lux },
    { category: "Web Design", title: "E-commerce Platform", text: "Nullam id dolor id nibh ultricies vehicula ut id elit.", image: brand },
    { category: "Graphics", title: "Digital Art Collection", text: "Cras mattis consectetur purus sit amet fermentum.", image: web },
  ],
};

export const testimonials = {
  subTitle:
    "Lorem ipsum dolor sit amet consectetur adipisicing elit. Error iure repellat pariatur illo unde ullam laudantium doloremque? Sed, cumque nulla?",
  reviews: [
    {
      heading: "Impedit dolor facilis nulla",
      paragraphs: [
        "Enim nisi quem export duis labore cillum quae magna enim sint quorum nulla quem veniam duis minim tempor labore quem eram duis noster aute amet eram fore quis sint minim.",
        "Omnis aspernatur accusantium qui delectus praesentium repellendus. Facilis sint odio aspernatur voluptas commodi qui qui qui pariatur. Corrupti deleniti itaque quaerat ipsum deleniti culpa tempora tempore. Et consequatur exercitationem hic aspernatur nobis est voluptatibus architecto laborum.",
      ],
      name: "Jena Karlis",
      job: "Store Owner",
      image: man2,
    },
  ],
};

export const services = {
  subTitle: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus, accusantium.",
  heading: "Consectetur adipiscing elit sed do eiusmod tempor",
  text: "Lorem ipsum, dolor sit amet consectetur adipisicing elit.",
  cards: [
    { icon: "fa-solid fa-heart-pulse", title: "Eget nulla facilisi etiam", text: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Exercitationem, magnam?" },
    { icon: "fa-solid fa-chalkboard", title: "Duis aute irure dolor", text: "Lorem ipsum dolor sit amet consectetur adipisicing." },
    { icon: "fa-solid fa-tower-broadcast", title: "Excepteur sint occaecat", text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Illum, temporibus molestias?" },
    { icon: "fa-solid fa-vector-square", title: "Tempor incididunt ut labore", text: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Amet." },
  ],
};

export const faqs = {
  subTitle:
    "Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur vel illum qui dolorem",
  items: [
    { question: "Non consectetur a erat nam at lectus urna duis?", answer: "Feugiat pretium nibh ipsum consequat. Tempus iaculis urna id volutpat lacus laoreet non curabitur gravida. Venenatis lectus magna fringilla urna porttitor rhoncus dolor purus non." },
    { question: "Feugiat scelerisque varius morbi enim nunc faucibus?", answer: "Dolor sit amet consectetur adipiscing elit pellentesque habitant morbi. Id interdum velit laoreet id donec ultrices." },
    { question: "Dolor sit amet consectetur adipiscing elit pellentesque?", answer: "Eleifend mi in nulla posuere sollicitudin aliquam ultrices sagittis orci. Faucibus pulvinar elementum integer enim neque volutpat ac tincidunt vitae." },
    { question: "Ac odio tempor orci dapibus. Aliquam eleifend mi in nulla?", answer: "Dolor sit amet consectetur adipiscing elit pellentesque habitant morbi. Mauris vitae ultricies leo integer malesuada nunc vel risus commodo." },
    { question: "Tempus quam pellentesque nec nam aliquam sem et tortor?", answer: "Molestie a iaculis at erat pellentesque adipiscing commodo. Dignissim suspendisse in est ante in nibh mauris cursus mattis." },
    { question: "Perspiciatis quod quo quos nulla quo illum ullam?", answer: "Enim ea facilis quaerat voluptas quidem et dolorem. Quis et consequatur non sed in suscipit sequi." },
  ],
};

export const contact = {
  heading: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum, sit.",
  text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus dolores explicabo ipsa maxime corrupti ratione quos autem repellendus?",
  email: "info@example.com",
  phone: "+1 5589 55488 558",
  address: "A108 Adam Street, New York, NY 535022",
};
