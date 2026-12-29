from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from threading import Thread
class Handler(SimpleHTTPRequestHandler):
 def __init__(self,*a,**kw):super().__init__(*a,directory='../verification/www',**kw)
 def log_message(self,*a):pass
httpd=ThreadingHTTPServer(('127.0.0.1',1235),Handler)
Thread(target=httpd.serve_forever,daemon=True).start()
