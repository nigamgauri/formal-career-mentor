from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
import sqlite3
import os

app = FastAPI()

def init_db():
    conn = sqlite3.connect("database.db")
    c = conn.cursor()
    c.execute('''CREATE TABLE IF NOT EXISTS tasks (id INTEGER PRIMARY KEY, title TEXT)''')
    c.execute('''CREATE TABLE IF NOT EXISTS chat (id INTEGER PRIMARY KEY, sender TEXT, message TEXT)''')
    conn.commit()
    conn.close()

init_db()

class Task(BaseModel):
    title: str

class ChatMsg(BaseModel):
    sender: str
    message: str

@app.post("/api/tasks")
def add_task(task: Task):
    conn = sqlite3.connect("database.db")
    c = conn.cursor()
    c.execute("INSERT INTO tasks (title) VALUES (?)", (task.title,))
    conn.commit()
    task_id = c.lastrowid
    conn.close()
    return {"id": task_id, "title": task.title}

@app.get("/api/tasks")
def get_tasks():
    conn = sqlite3.connect("database.db")
    c = conn.cursor()
    c.execute("SELECT id, title FROM tasks")
    tasks = [{"id": row[0], "title": row[1]} for row in c.fetchall()]
    conn.close()
    return tasks

@app.post("/api/chat")
def add_chat(msg: ChatMsg):
    conn = sqlite3.connect("database.db")
    c = conn.cursor()
    c.execute("INSERT INTO chat (sender, message) VALUES (?, ?)", (msg.sender, msg.message))
    conn.commit()
    conn.close()
    return {"status": "ok"}

@app.get("/api/chat")
def get_chat():
    conn = sqlite3.connect("database.db")
    c = conn.cursor()
    c.execute("SELECT id, sender, message FROM chat")
    messages = [{"id": row[0], "sender": row[1], "message": row[2]} for row in c.fetchall()]
    conn.close()
    return messages

app.mount("/", StaticFiles(directory=".", html=True), name="static")
