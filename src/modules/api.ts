import type { Partition, CartInfo } from "./types";
import { PARTITIONS_MOCK } from "./mock";

// Получение списка с фильтрами
export async function getPartitions(
  title: string = "",
  type: string = ""
): Promise<Partition[]> {
  try {
    const params = new URLSearchParams();
    if (title) params.append("title", title);
    if (type) params.append("type", type);

    const response = await fetch(`/api/partitions?${params.toString()}`);
    if (!response.ok) throw new Error(`HTTP error: ${response.status}`);

    const json = await response.json();
    return json.data; // В Go API ответ обернут в {"data": ...}
  } catch (error) {
    console.warn("API Error, using mock data:", error);
    // Простая фильтрация моков на клиенте для теста
    return PARTITIONS_MOCK.filter(
      (p) =>
        p.title.toLowerCase().includes(title.toLowerCase()) &&
        (type === "" || p.type.toLowerCase() === type.toLowerCase())
    );
  }
}

// Получение одной записи
export async function getPartitionById(id: number): Promise<Partition | null> {
  try {
    const response = await fetch(`/api/partitions/${id}`);
    if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
    const json = await response.json();
    return json.data;
  } catch (error) {
    console.warn("API Error, using mock data:", error);
    return PARTITIONS_MOCK.find((p) => p.id === id) || null;
  }
}

// Получение инфо о корзине
export async function getCartInfo(): Promise<CartInfo> {
  try {
    // В Лаб 5 авторизацию пока не делаем жесткой,
    // но если сервер требует токен, тут будет 401.
    // Пока возвращаем заглушку, т.к. авторизация в Лаб 6.
    const response = await fetch("/api/calculations/cart");
    if (!response.ok) throw new Error("Auth required or API error");
    const json = await response.json();
    return json.data;
  } catch (error) {
    return { calculation_id: 0, items_count: 0 };
  }
}

export async function getCartMock(): Promise<CartInfo> {
  try {
    const response = await fetch("/api/calculations/cart/mock");
    if (!response.ok) throw new Error("API error");

    const json = await response.json();
    // Возвращаем данные из поля data
    return json.data;
  } catch (error) {
    console.warn("Cart API failed, returning 0");
    return { calculation_id: 0, items_count: 0 };
  }
}
