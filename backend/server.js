require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
    res.json({ status: "ok" });
});

// About page
app.get('/about', (req, res) => {
    res.json({
        name: "Lê Thị Bích Trâm",
        studentId: "2251220021",
        class: "22CT4"
    });
});

// Kết nối MongoDB
mongoose.connect(process.env.DB_URL)
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('MongoDB connection error:', err));

// Schema Note
const noteSchema = new mongoose.Schema({
    content: String
});

const Note = mongoose.model('Note', noteSchema);

// Lấy danh sách notes
app.get('/api/notes', async (req, res) => {
    try {
        const notes = await Note.find();
        res.json(notes);
    } catch (error) {
        res.status(500).json({ error: "Lỗi server" });
    }
});

// Thêm note
app.post('/api/notes', async (req, res) => {
    try {
        const newNote = new Note({ content: req.body.content });
        await newNote.save();
        res.status(201).json(newNote);
    } catch (error) {
        res.status(500).json({ error: "Lỗi server" });
    }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`${process.env.APP_NAME} is running on port ${PORT}`);
});
