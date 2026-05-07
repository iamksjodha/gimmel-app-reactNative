import AsyncStorage from "@react-native-async-storage/async-storage";
import { ApiCallGet } from "../../apiCall/apiCall";
import { ApiConfig } from "../../apiCall/apiConfig";

const materialQuestion = async (id, type) => {
  const token = await AsyncStorage.getItem('token');
  const userId = await AsyncStorage.getItem('id');
  const { authBaseUrl, materialQuestion } = ApiConfig;
  if (type === "Quiz") {
    url = authBaseUrl + materialQuestion[type] + id + "?userId=" + userId;
  } else {
    url = authBaseUrl + materialQuestion[type] + id;
  }

  const params = {};
  const headers = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  };
  return ApiCallGet(url, params, headers);
}

const regenerateMaterialQuestion = async (id, type, val) => {

  const token = await AsyncStorage.getItem('token');
  const { authBaseUrl, regenerate } = ApiConfig;
  const url = authBaseUrl + regenerate[type] + id + '?type=' + val;
  const params = {};
  const headers = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  };
  console.log(url, "url")
  return ApiCallGet(url, params, headers);
}

const downloadMaterialQuestion = async (id, type) => {

  const token = await AsyncStorage.getItem('token');
  const { authBaseUrl, download } = ApiConfig;
  const url = authBaseUrl + download[type] + id;

  return { url, token };
}
export { materialQuestion, regenerateMaterialQuestion, downloadMaterialQuestion };