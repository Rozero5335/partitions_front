import type { Partition } from "./types";

export const PARTITIONS_MOCK: Partition[] = [
  {
    id: 1,
    title: "Каркасная перегородка 'Стандарт' (Mock)",
    type: "каркасная",
    rw_index: 54.0,
    thickness: 100,
    description: "Базовая звукоизоляция для жилых помещений. Mock-данные.",
    image: "", // Будет подставлена заглушка
  },
  {
    id: 2,
    title: "Бескаркасная система 'Слим' (Mock)",
    type: "бескаркасная",
    rw_index: 48.5,
    thickness: 55,
    description: "Тонкая система для экономии пространства. Mock-данные.",
    image: "",
  },
  {
    id: 3,
    title: "Кинотеатральная перегородка 'PRO' (Mock)",
    type: "специальная",
    rw_index: 72.0,
    thickness: 150,
    description: "Максимальная защита для студий и кинотеатров. Mock-данные.",
    image: "",
  },
];
