import http.server,socketserver,os,sys
d,port=sys.argv[1],int(sys.argv[2]);os.chdir(d)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
socketserver.ThreadingTCPServer.allow_reuse_address=True
socketserver.ThreadingTCPServer(('127.0.0.1',port),H).serve_forever()
