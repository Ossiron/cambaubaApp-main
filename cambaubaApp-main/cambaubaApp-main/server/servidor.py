# INSTRUÇÃO DO PROGRAMA
# ENVIE UM QUERY AO ENDEREÇO ESPECIFICADO
# HÁ DE SER UMA STRING NO FORMATO JSON COMO:
# {
#   query:'SELECT * FROM itens;', #exemplo de codigo para o SQLite
#   expectResponse:true
# }
# !!! ATENÇÃO: SOMENTE UMA REQUISIÇÃO SQL POR VEZ !!! #

import socket
import configparser
import json
import sqlite3
import atexit

import time
import datetime
import base64

ip = '127.0.0.1'
port = 98

cfFile='config.cfg'
dbFile='database.db'

try:
    file = open(cfFile,'r')
    file.close()
    print('Arquivo de configuração encontrado')
    config=configparser.ConfigParser()
    config.read(cfFile)
    ip = config.get('Atual','endereço')
    port = int(config.get('Atual','porta'))
except FileNotFoundError:
    config = configparser.ConfigParser()
    config.add_section('Padrão')
    config.set('Padrão','endereço','127.0.0.1')
    config.set('Padrão','porta','98')
    config.add_section('Atual')
    config.set('Atual','endereço','127.0.0.1')
    config.set('Atual','porta','98')

    with open(cfFile,'w') as file:
        config.write(file)
    file.close()
    print('Arquivo de configuração não encontrado. Criando novo.')
    ip='127.0.0.1'
    port=98

itens = [{'id':0,'nome':'Tablet','qtd':33,},
  {'id':1,'nome':'Notebook','qtd':24,},
  {'id':2,'nome':'Fonte','qtd':24,},
  {'id':3,'nome':'Celular','qtd':4,},
  {'id':4,'nome':'iPad','qtd':4,}];

dbcon = sqlite3.connect(dbFile)
#dbcon.autocommit = True
cursor = dbcon.cursor()

cursor.execute('''
    PRAGMA foreign_keys = ON;
''')

cursor.execute('''
     CREATE TABLE IF NOT EXISTS usuarios(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT,  
        senha TEXT,
        admin BOOLEAN
    );
''')

cursor.execute('''
    CREATE TABLE IF NOT EXISTS itens(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT,
        qtd INTEGER
    );
''')

cursor.execute('''
    CREATE TABLE IF NOT EXISTS emprestimo(
        u_id INTEGER,
        i_id INTEGER,
        data INTEGER,
        qtd INTEGER,
        aprovado BOOLEAN DEFAULT 0,
        devolveu BOOLEAN DEFAULT 0,
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        FOREIGN KEY(u_id) REFERENCES usuarios(id),
        FOREIGN KEY(i_id) REFERENCES itens(id)
    );
''')

cursor.execute('''
    CREATE TABLE IF NOT EXISTS token(
        pass TEXT,
        id INTEGER PRIMARY KEY
    );
''')

cursor.execute('''CREATE TABLE IF NOT EXISTS logs(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    acao INTEGER,
    at_id INTEGER,
    au_id INTEGER,
    param TEXT,
    data INTEGER
)''')



d = time.time()
da = datetime.datetime.fromtimestamp(int(d))
rt = da.strftime('%dTOKEN%H%M%S')
rr = base64.encodebytes(rt.encode('utf-8'))
r = rr.decode('utf-8')[:12]

print('ADMIN TOKEN ['+r+']')
cursor.execute("""
    INSERT OR REPLACE INTO token(pass, id) VALUES('"""+r+"""',0)
""")


#tabela de emprestimo antiga
''' CREATE TABLE IF NOT EXISTS emprestimo(
        u_id INTEGER,
        i_id INTEGER,
        data INTEGER,
        qtd INTEGER,
        aprovado BOOLEAN DEFAULT 0,
        devolveu BOOLEAN DEFAULT 0,
        PRIMARY KEY (u_id, i_id, id),
        FOREIGN KEY(u_id) REFERENCES usuarios(id),
        FOREIGN KEY(i_id) REFERENCES itens(id)
    );
'''


for i in itens:
    cursor.execute("INSERT OR IGNORE INTO itens(id, nome, qtd) VALUES ({}, '{}', {});".format(i['id'],i['nome'],i['qtd']))

dbcon.commit()

#cursor.execute('SELECT * FROM itens')
#rows = cursor.fetchall()
#for row in rows:
#    print(row)

print(f'Escutando no endereço {ip}:{port}')

ap = (ip,port)

s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
s.bind(ap)
s.listen(0)

def cleanup():
    s.close()
    dbcon.close()
    print('terminou')

atexit.register(cleanup)

pad = b'\x0d\x0d\x0a'
#pad = b'\r\r\n'

httpHeader = '''HTTP/1.1 200 OK
Date: Tue, 11 Nov 2025 23:04:00 GMT
Server: Apache/2.4.41 (Ubuntu)
Last-Modified: Mon, 10 Nov 2025 10:00:00 GMT
ETag: "5f8e6c7d-100"
Access-Control-Allow-Origin:*
'''#Content-Length: 15
#Content-Type: text/plain; charset=utf-8

#This is a test.
#'''


while True:
    try:
        conn,addr = s.accept()
        with conn:
            print(f'Connected to {addr[0]}:{addr[1]} fileno:{conn.fileno()} \n')
            while conn.fileno()!=-1:
                data = conn.recv(1024)
                if not data:
                    break
                dd = data.decode(encoding="utf-8", errors="ignore")
                print(f'Raw packet from {addr}:\n`{dd}`\n')
                p = dd.rfind('\n')
                if p:
                    sjs = dd[p+1:]
                    print(f'Processed packet from {addr}:\n`{sjs}`')
                    l=None
                    try:
                        l = json.loads(sjs)
                    except:
                        print('Not a JSON packet.')
                        pass
                    if (l!=None):
                        print(f'Raw list:\n`{l}`\n')
                        for m in l:
                            print(str(m)+':'+str(l[m]))
                        q = l['query']
                        er = l['expectResponse']
                        if q:
                            res={}
                            try:
                                cursor.execute(q)
                                if er:
                                    rows = cursor.fetchall()
                                    if rows:
                                        res['response']=rows
                                        res['response'].insert(0,[desc[0] for desc in cursor.description])
                                res['success']=True
                            except sqlite3.Error as e:
                                print('error:',str(e))
                                res['response']=str(e)
                                res['success']=False
                            rjson=json.dumps(res)
                            msg=httpHeader+f'\r\r\nContent-Length: {len(rjson)}\r\r\nContent-Type: text/plain; charset=utf-8\r\r\n\n'+rjson+'\n'
                            print(f'\nSending packet to {addr}:\n`{rjson}`')
                            conn.send(msg.encode('utf-8'))
                    #msg=httpHeader+f'\r\r\nContent-Length: {len(sjs)}\r\r\nContent-Type: text/plain; charset=utf-8\r\r\n\n'+sjs+'\n'
                    #conn.send(msg.encode('utf-8'))
                #conn.send(response.encode('utf-8'))
                conn.close()
            print('Socket closed. \n')
    except socket.error as e:
        print(f'Socket error:\n{e} \n')
                

print(f'Listening on {ap[0]}:{ap[1]}')
