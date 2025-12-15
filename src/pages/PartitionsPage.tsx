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
// Redux хуки
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../store/store";
import { setSearchQuery } from "../store/filterSlice";

import PartitionCard from "../components/PartitionCard";
import BreadCrumbs from "../components/BreadCrumbs";
import { getPartitions, getCartMock } from "../modules/api";
import type { Partition } from "../modules/types";

export default function PartitionsPage() {
  const [partitions, setPartitions] = useState<Partition[]>([]);
  const [loading, setLoading] = useState(true);
  const [cartCount, setCartCount] = useState(0);

  // 1. Достаем значение поиска из Redux
  const titleSearch = useSelector(
    (state: RootState) => state.filter.searchQuery
  );
  // 2. Получаем dispatch для изменения стора
  const dispatch = useDispatch();

  const fetchData = async (queryOverride?: string) => {
    setLoading(true);
    // Берем или переданный аргумент, или значение из Redux
    const query = queryOverride !== undefined ? queryOverride : titleSearch;

    try {
      const [data, cart] = await Promise.all([
        getPartitions(query, ""),
        getCartMock(),
      ]);
      setPartitions(data);
      setCartCount(cart.items_count);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // При загрузке страницы используем сохраненный в Redux поиск
    fetchData();
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchData();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;

    // 3. Отправляем изменения в Redux
    dispatch(setSearchQuery(val));

    if (val === "") {
      fetchData("");
    }
  };

  return (
    <Container className="pb-5">
      <BreadCrumbs crumbs={[{ label: "Каталог" }]} />

      <div className="d-flex justify-content-between align-items-center mb-4 mt-3">
        <h2 className="mb-0">Каталог решений</h2>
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
              value={titleSearch} // Значение из Redux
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
        // АДАПТИВНОСТЬ: xs=1 (телефон), md=2 (планшет), lg=3 (десктоп)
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
