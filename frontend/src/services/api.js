const API_BASE_URL = 'http://127.0.0.1:5000/api';

/**
 * Отримує список тем для вказаного предмету.
 * @param {string} algeoName - Назва предмету (наприклад, 'a7').
 * @returns {Promise<string[]>} - Масив з назвами тем.
 */
export async function getTestThemes(algeoName) {
  const url = `${API_BASE_URL}/tests/${algeoName}`;
  console.log(`[API] Запит на getTestThemes: ${url}`);
  try {
    const response = await fetch(url);
    if (!response.ok) {
      console.error(`[API] Помилка відповіді від сервера: ${response.status} ${response.statusText}`);
      throw new Error('Failed to fetch themes');
    }
    return await response.json();
  } catch (error) {
    console.error('[API] Помилка мережевого запиту в getTestThemes:', error);
    throw error;
  }
}

/**
 * Отримує список тем для вказаного предмету.
 * @param {string} algeoName - Назва предмету (наприклад, 'a7').
 * @returns {Promise<string[]>} - Масив з назвами тем.
 */
export async function getFullTest(algeoName, themeName) {
  const url = `${API_BASE_URL}/tests/${algeoName}/${encodeURIComponent(themeName)}`;
  console.log(`[API] Запит на getFullTest: ${url}`);
  try {
    const response = await fetch(url);
    if (!response.ok) {
      console.error(`[API] Помилка відповіді від сервера: ${response.status} ${response.statusText}`);
      throw new Error('Failed to fetch the full test');
    }
    return await response.json();
  } catch (error) {
    console.error('[API] Помилка мережевого запиту в getFullTest:', error);
    throw error;
  }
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
