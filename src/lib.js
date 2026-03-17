export const BACKENDURL = "https://backend-jwt-31fv.onrender.com/";
export function callApi(reqMethod, url, data, responseHandler,jwttoken="") {
    let options;
    if (reqMethod === "GET" || reqMethod === "DELETE") 
        options = {method: reqMethod, headers:{'Content-Type': 'application/json','jwttoken': jwttoken}};
    else
        options = {method: reqMethod, headers:{'Content-Type': 'application/json', 'jwttoken': jwttoken}, body: data};
    fetch(url, options)
        .then((response)=>{
            if (!response.ok) {
                throw new Error(response.status+": "+response.statusText);
            }
            return response.text();
        })
        .then(data => responseHandler(data))
        .catch(error => console.error('Error:', error));
}
export function setSession(sesName, sesValue, expInDays){
    let d = new Date();
    let expires = new Date(d.getTime()+ (expInDays*24*60*60*1000));
    document.cookie = `${sesName}=${sesValue}; expires=${expires}; path=/`;

}