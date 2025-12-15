import { useEffect, useState } from "react";
import {
  Container,
  Row,
  Col,
  Form,
  Button,
  Spinner,
  Alert,
} from "react-bootstrap";
import PartitionCard from "../components/PartitionCard";
import BreadCrumbs from "../components/BreadCrumbs";
// Импортируем getCartMock вместо getCartInfo
import { getPartitions, getCartMock } from "../modules/api";
import type { Partition } from "../modules/types";

export default function PartitionsPage() {
  const [partitions, setPartitions] = useState<Partition[]>([]);
  const [loading, setLoading] = useState(true);
  const [cartCount, setCartCount] = useState(0); // Сюда прилетит 0 из мока
  const [titleSearch, setTitleSearch] = useState("");

  const fetchData = async (queryOverride?: string) => {
    setLoading(true);
    const query = queryOverride !== undefined ? queryOverride : titleSearch;

    try {
      const [data, cart] = await Promise.all([
        getPartitions(query, ""),
        // ВЫЗЫВАЕМ НОВЫЙ MOCK МЕТОД
        getCartMock(),
      ]);
      setPartitions(data);
      setCartCount(cart.items_count); // Установит 0
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchData();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setTitleSearch(val);
    if (val === "") {
      fetchData("");
    }
  };

  return (
    <Container className="pb-5">
      <BreadCrumbs crumbs={[{ label: "Каталог" }]} />

      <div className="d-flex justify-content-between align-items-center mb-4 mt-3">
        <h2 className="mb-0">Каталог решений</h2>

        {/* КНОПКА теперь показывает данные из MOCK метода (0) */}
        <Button variant="primary" disabled>
          🛒 Корзина{" "}
          <span className="badge bg-light text-dark ms-1">{cartCount}</span>
        </Button>
      </div>

      <Form
        onSubmit={handleSearchSubmit}
        className="bg-light p-3 rounded mb-4 border"
      >
        <Row className="g-3">
          <Col md={10}>
            <Form.Control
              placeholder="Поиск по названию..."
              value={titleSearch}
              onChange={handleInputChange}
            />
          </Col>
          <Col md={2}>
            <Button type="submit" variant="dark" className="w-100">
              Найти
            </Button>
          </Col>
        </Row>
      </Form>

      {loading ? (
        <div className="text-center py-5">
          <Spinner animation="border" />
        </div>
      ) : partitions.length === 0 ? (
        <Alert variant="info">Перегородок по вашему запросу не найдено.</Alert>
      ) : (
        <Row xs={1} md={2} lg={3} className="g-4">
          {partitions.map((p) => (
            <Col key={p.id}>
              <PartitionCard partition={p} />
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
}
