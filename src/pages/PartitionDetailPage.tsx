import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  Container,
  Row,
  Col,
  Image,
  Button,
  Spinner,
  Table,
} from "react-bootstrap";
import BreadCrumbs from "../components/BreadCrumbs";
import { getPartitionById } from "../modules/api";
import type { Partition } from "../modules/types";
import { ROUTES } from "../Routes";
import defaultImg from "../assets/default-partition.jpg";

export default function PartitionDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [partition, setPartition] = useState<Partition | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      getPartitionById(Number(id))
        .then(setPartition)
        .finally(() => setLoading(false));
    }
  }, [id]);

  if (loading)
    return (
      <Container className="text-center py-5">
        <Spinner animation="border" />
      </Container>
    );
  if (!partition)
    return (
      <Container className="py-5">
        <h2>Перегородка не найдена</h2>
      </Container>
    );

  const imgUrl = partition.image ? `/images/${partition.image}` : defaultImg;

  return (
    <Container className="pb-5">
      <BreadCrumbs
        crumbs={[
          { label: "Каталог", path: ROUTES.PARTITIONS },
          { label: partition.title },
        ]}
      />

      <Row className="mt-4">
        <Col md={6}>
          <Image
            src={imgUrl}
            fluid
            rounded
            className="shadow-sm mb-4"
            onError={(e) => (e.currentTarget.src = defaultImg)}
          />
        </Col>
        <Col md={6}>
          <h1 className="mb-3">{partition.title}</h1>
          <span className="badge bg-secondary mb-4 fs-6">{partition.type}</span>

          <p className="lead">
            {partition.description || "Описание отсутствует."}
          </p>

          <h4 className="mt-4">Технические характеристики</h4>
          <Table striped bordered hover className="mt-2">
            <tbody>
              <tr>
                <td>Индекс изоляции (Rw)</td>
                <td>
                  <strong>{partition.rw_index} дБ</strong>
                </td>
              </tr>
              <tr>
                <td>Толщина конструкции</td>
                <td>{partition.thickness} мм</td>
              </tr>
              <tr>
                <td>Тип монтажа</td>
                <td>{partition.type}</td>
              </tr>
            </tbody>
          </Table>

          <div className="mt-4 d-grid gap-2">
            {/* В Лаб 5 кнопка пока просто заглушка или ведет на логин */}

            <Link to={ROUTES.PARTITIONS}>
              <Button variant="outline-dark" className="w-100">
                Назад в каталог
              </Button>
            </Link>
          </div>
        </Col>
      </Row>
    </Container>
  );
}
