import express from "express";
import users from "./routes/users";

const app = express();
app.use(express.json());

app.use("/users", users);

const PORT = Number(process.env.PORT) || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
