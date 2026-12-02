export const readLocalData = <T>(key: string, initialData: T): T => {
  const savedData = window.localStorage.getItem(key);
  return savedData === null ? initialData : (JSON.parse(savedData) as T);
};

export const writeLocalData = <T>(key: string, data: T): void => {
  window.localStorage.setItem(key, JSON.stringify(data));
};
