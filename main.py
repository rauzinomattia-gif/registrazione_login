from fastapi import FastAPI, Form
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
import pandas as pd

app = FastAPI()

df = pd.read_excel("/workspaces/registrazione_login/dati.xlsx")

app.mount("/static", StaticFiles(directory="static"), name="static")

@app.get("/") 
def home():
    return FileResponse('static/html/index.html')

@app.get("/home")
def home_page():
    return FileResponse('static/html/home.html')


@app.post("/reg") 
def Registrazione(username: str = Form(...), password: str = Form(...)):
    df.loc[len(df)] = [username, password]
    df.to_excel("/workspaces/registrazione_login/dati.xlsx", index=False)
    return {"messaggio": 1}


@app.post("/login")
def Controlla(username: str = Form(...), password: str = Form(...)):
    risultato = df[(df["USERNAME"] == username) & (df["PASSWORD"] == password)]
    if not risultato.empty:
        return {"messaggio": 1}
    else:
        return {"messaggio": 0}