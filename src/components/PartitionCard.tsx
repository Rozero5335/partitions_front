import { Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import type { Partition } from "../modules/types";
// Убедись, что картинка существует, или удали импорт и используй заглушку текстом
import defaultImg from "../assets/default-partition.jpg";

interface PartitionCardProps {
  partition: Partition;
}

export default function PartitionCard({ partition }: PartitionCardProps) {
  // Проверка картинки (если путь приходит из API, добавляем префикс /images/)
  const imageUrl = partition.image ? `/images/${partition.image}` : defaultImg;

  return (
    <Card className="h-100 shadow-sm border-0">
      <Card.Img
        variant="top"
        src={imageUrl}
        style={{ height: "200px", objectFit: "cover" }}
        onError={(e) => {
          e.currentTarget.src = defaultImg;
        }}
      />
      <Card.Body className="d-flex flex-column">
        <Card.Title className="fw-bold">{partition.title}</Card.Title>

        <div className="flex-grow-1 my-3">
          <div className="d-flex justify-content-between border-bottom pb-2 mb-2">
            <span className="text-muted">Тип:</span>
            <span>{partition.type}</span>
          </div>
          <div className="d-flex justify-content-between border-bottom pb-2 mb-2">
            <span className="text-muted">Rw:</span>
            <span className="fw-bold text-primary">
              {partition.rw_index} дБ
            </span>
          </div>
        </div>

        {/* ТОЛЬКО ОДНА КНОПКА: Подробнее */}
        <Link
          to={`/partitions/${partition.id}`}
          className="text-decoration-none w-100"
        >
          <Button variant="outline-primary" className="w-100">
            Подробнее
          </Button>
        </Link>
      </Card.Body>
    </Card>
  );
}
