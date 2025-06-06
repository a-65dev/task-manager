function loadState<T>(key: string): T | undefined {
  try {
    const jsonState = localStorage.getItem(key);
    if (!jsonState) {
      return undefined;
    }
    return JSON.parse(jsonState);
  } catch (error) {
    console.log(error);
    return undefined;
  }
}

function saveState<T>(state: T, key: string) {
  const stringState = JSON.stringify(state);
  localStorage.setItem(key, stringState);
}

function removeState(key: string) {
  localStorage.removeItem(key);
}

const localStorageService = { loadState, saveState, removeState };
export default localStorageService;
