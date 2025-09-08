async function fetchUserData(userId) {
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
        const data = await response.json();
        return data;
    } catch (err) {
        console.error("Error fetching user data:", err);
    }
}

fetchUserData(1).then(user => console.log(user.name));
