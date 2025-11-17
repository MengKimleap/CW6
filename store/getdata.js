export const getData = async (endpoint) => {
    const url = `https://api.escuelajs.co/api/v1/${endpoint}`;
    const response = await fetch("https://api.escuelajs.co/api/v1/products");
    return response.json();
}
