import { ref,toValue } from "vue";

export const useApi = (baseUrl, resourcePath, options={}) => {
  const accessToken = localStorage.getItem("access_token") || "";

  const headers = {
    Authorization: `Bearer ${accessToken}`,
    "Content-Type": "application/json",
  };

  const data = ref(null);
  const error = ref(null);
  const loading = ref(false);
  




  const fetchData = async () => {
    loading.value = true;
    
    try {
   
      const currentPath = toValue(resourcePath);
      const finalUrl = `${baseUrl}/${currentPath}`;
      const resolvedBody = toValue(options.body)
       const response = await fetch(finalUrl, {
        method: options.method,
        headers,
        body: resolvedBody,
      });
      if (!response.ok) {
        throw new Error(response.statusText);
      }
      data.value = await response.json();
    } catch (err) {
      error.value = err;
    } finally {
      loading.value = false;
    }
  };

  return { data, error, loading, fetchData };
};
