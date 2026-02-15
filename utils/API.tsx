import axios from 'axios'

export const fetchCategory = async () => {
    try {
        // You MUST include https:// or fetch will fail
        const response = await axios.get('https://themealdb.com/api/json/v1/1/categories.php');
        // const res = await fetch('https://www.themealdb.com/api/json/v1/1/categories.php',{method:'get'})
        console.log("fetchCategory:", response.data);
 
        return response.data.categories// Return the actual array of categories
    } catch (error) {
        console.log("Category Fetch Error:", error);
        return []; // Return empty array so your app doesn't crash
    }
}
 
export const fetchMealData = async (category:string) => {
    try {
        // You MUST include https:// or fetch will fail
        const response = await axios.get(`https://themealdb.com/api/json/v1/1/filter.php?c=${category}`);
        // const res = await fetch('https://www.themealdb.com/api/json/v1/1/categories.php',{method:'get'})
        console.log("fetchMealData", response.data);

        return response.data.meals// Return the actual array of categories
    } catch (error) {
        console.log("mealData Fetch Error:", error);
        return []; // Return empty array so your app doesn't crash
    }
}


export const fetchMealDetails = async (id:number) => {
    try {
        // You MUST include https:// or fetch will fail
        const response = await axios.get(`https://themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
        console.log("fetchMealDetails fetched:", response.data);

        return response.data.meals[0]// Return the actual array of categories
    } catch (error) {
        console.log("mealDetails Fetch Error:", error);
        return []; // Return empty array so your app doesn't crash
    }
}



       // AXIOS vs Fetch
// i notice it those not sen the data but wraps it with objects like header, config
// Exactly! You’ve just discovered the biggest difference between Axios and Fetch.

// When you use fetch(), you are getting a Response object that you have to manually parse. When you use axios.get(), Axios gives you a complete "envelope" of information about the entire communication with the server.

// The "Envelope" Analogy
// Think of the Axios response like a physical piece of mail:

// The Envelope (config, headers): Shows the address it was sent to, the time it was sent, and the "stamps" (metadata).

// The Status Code (status): A stamp that says "Delivered" (200) or "Address not found" (404).

// The Letter Inside (data): This is the actual content you care about.
