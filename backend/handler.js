import notes from "./notes.js"

let noteList = notes

export const getAllNotes = (req,res) => {
    res.json(noteList)
}

export const getNoteById = (req,res) => {
    const { id } = req.params
    const note = noteList.find((n) => n.id === parseInt(id))

    if (!notes) return res.status(404).json({message : "note not founds"} )
    res.json(note)
};

export const createNote = (req, res) => {
  const { title, content } = req.body;

  if (!title || !content)
    return res.status(400).json({ message: "Title and content are required" });

  const newNote = {
    id: noteList.length ? noteList[noteList.length - 1].id + 1 : 1,
    title,
    content,
  };

  noteList.push(newNote);
  res.status(201).json(newNote);
};

export const updateNote = (req, res) => {
  const { id } = req.params;
  const { title, content } = req.body;

  const index = noteList.findIndex((n) => n.id === parseInt(id));
  if (index === -1) return res.status(404).json({ message: "Note not found" });

  noteList[index] = { id: parseInt(id), title, content };
  res.json(noteList[index]);
};

export const deleteNote = (req, res) => {
  const { id } = req.params;
  const note = noteList.find((n) => n.id === parseInt(id));

  if (!note) return res.status(404).json({ message: "Note not found" });

  noteList = noteList.filter((n) => n.id !== parseInt(id));
  res.json({ message: `Note ${id} deleted` });
};