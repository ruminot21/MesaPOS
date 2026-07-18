from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
import os

PORT = 8000
ROOT = Path(__file__).resolve().parent
os.chdir(ROOT)

print(f"MesaPOS iniciado en http://localhost:{PORT}")
print("Cliente: http://localhost:8000/")
print("Mesero: http://localhost:8000/mesero/")
print("Cocina: http://localhost:8000/cocina/")
print("Admin: http://localhost:8000/admin/")

ThreadingHTTPServer(("0.0.0.0", PORT), SimpleHTTPRequestHandler).serve_forever()
