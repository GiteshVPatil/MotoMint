import express from 'express';

const app = express();
const PORT = process.env.PORT || 3000;
app.set("view engine", "ejs");

app.get('/', (req, res) => {
    res.send('server is started');
});
app.get('/api/data', (req, res) => {
    const data = [
        {
            id: 1,
            name: "Gitesh",
            role: "Frontend Developer",
            experience: "Fresher"
        },
        {
            id: 2,
            name: "Rahul",
            role: "Backend Developer",
            experience: "1 Year"
        },
        {
            id: 3,
            name: "Sneha",
            role: "UI/UX Designer",
            experience: "2 Years"
        }
    ]
    res.json(data);
});
app.get("/login", (req, res) => {
    res.render("login");
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});