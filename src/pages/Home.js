import React from 'react';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Image } from 'react-bootstrap';
import './styles.css';

function Home() {
  const items = [
    {
      title: "Phones",
      link: "/products/phones",
      img: "https://www.91-cdn.com/hub/wp-content/uploads/2023/12/Top-phone-brands.png"
    },
    {
      title: "Laptops",
      link: "/products/laptops",
      img: "https://i.rtings.com/assets/pages/ZRskDBBI/best-laptop-brands-20230420-3-medium.jpg?format=auto"
    },
    {
      title: "Headphones",
      link: "/products/headphones",
      img: "https://www.livemint.com/lm-img/img/2024/09/12/1600x900/earphones_and_headphones_1726128766209_1726128770170.jpg"
    }
  ];

  return (
    <Container className="mt-4 p-0 home-page" fluid>
      <h2 className="text-center">Welcome to Our Store</h2>

      <Row className="mt-4">
        {items.map((item, idx) => (
          <Col key={idx} md={4} className="mb-4">
            <div className="d-flex flex-column align-items-center">
              <h4 className="text-center mb-3">{item.title}</h4>
              <Link to={item.link}>
                <Image
                  src={item.img}
                  alt={item.title}
                  loading="lazy"
                  className="w-100"
                  style={{
                    height: "280px",
                    objectFit: "cover",
                    borderRadius: "10px"
                  }}
                  fluid
                />
              </Link>
            </div>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Home;
