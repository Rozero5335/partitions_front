import { Button, Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import { ROUTES } from "../Routes";

export default function HomePage() {
  return (
    <div className="hero-section">
      <Container>
        <h1 className="display-3 fw-bold mb-4">Тишина под контролем</h1>
        <p className="lead mb-4">
          Профессиональный расчет звукоизоляции перегородок для жилых и
          коммерческих помещений. Выберите оптимальную конструкцию.
        </p>
        <Link to={ROUTES.PARTITIONS}>
          <Button variant="primary" size="lg">
            Перейти в каталог
          </Button>
        </Link>
      </Container>
    </div>
  );
}
