const API_BASE_URL = 'http://127.0.0.1:5000/api';

/**
 * Отримує список тем для вказаного предмету.
 * @param {string} algeoName - Назва предмету (наприклад, 'a7').
 * @returns {Promise<string[]>} - Масив з назвами тем.
 */
export async function getTestThemes(algeoName) {
  const response = await fetch(`${API_BASE_URL}/tests/${algeoName}`);
  if (!response.ok) {
    throw new Error('Failed to fetch test themes');
  }
  return response.json();
}

/**
 * Отримує повний тест (всі питання) для обраної теми.
 * @param {string} algeoName - Назва предмету.
 * @param {string} collectionName - Назва теми (колекції).
 * @returns {Promise<object[]>} - Масив з об'єктами питань.
 */
export async function getFullTest(algeoName, collectionName) {
  // Кодуємо назву колекції, щоб правильно обробити пробіли та інші символи в URL
  const encodedCollectionName = encodeURIComponent(collectionName);
  const response = await fetch(`${API_BASE_URL}/tests/${algeoName}/${encodedCollectionName}`);
  if (!response.ok) {
    throw new Error('Failed to fetch the full test');
  }
  return response.json();
}

/**
 * Отримує дані зображення у форматі Base64.
 * @param {string} algeoName - Назва предмету.
 * @param {string} imageId - ID зображення.
 * @returns {Promise<{imageData: string, contentType: string}>} - Об'єкт з Base64-даними та типом контенту.
 */
export async function getTaskImage(algeoName, imageId) {
  const response = await fetch(`${API_BASE_URL}/image/${algeoName}/${imageId}`);
  if (!response.ok) {
    throw new Error('Failed to fetch image data');
  }
  return response.json();
}
