import React from "react";
import ProjectDetailPage from "./ProjectDetailPage";

const ProShopProjectPage = () => {
  return (
    <ProjectDetailPage
      eyebrow="WEB ENGINEERING"
      title="Pro Shop"
      description="A full-stack MERN e-commerce application for sports equipment, combining product search, cart and order management, PayPal sandbox payments, customer reviews and ratings, and an admin dashboard. Built while following Brad Traversy’s ProShop course."
      tech={[
        "React",
        "Node.js",
        "MongoDB",
        "PayPal",
        "Redux",
      ]}
      sections={[
        {
          title: "E-Commerce Platform",
          content:
            "ProShop provides a platform for browsing and purchasing sports products with an intuitive user interface and backend functionality for managing inventory and orders.",
        },
        {
          title: "Payment Workflow",
          content:
            "The application integrates the PayPal sandbox to demonstrate the checkout and payment workflow without real transactions.",
        },
        {
          title: "Reviews & Administration",
          content:
            "Signed-in customers can rate and review products, and an admin dashboard lets administrators manage products, users, and orders.",
        },
      ]}
      githubUrl="https://github.com/mridulapbk/ProShop-E-Commerce-main"
    />
  );
};

export default ProShopProjectPage;