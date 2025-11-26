import socket
import configparser
import sys
import json

ip = '127.0.0.1'
port = 98

cfFile='config.cfg'

if len(sys.argv) == 1:

    try:
        file = open(cfFile,'r')
        file.close()
        #print('Arquivo de configuração encontrado')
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
        #print('Arquivo de configuração não encontrado. Criando novo.')
        ip='127.0.0.1'
        port=98
        
    print(f'Interface da database SQLite\n')# {ip}:{port}')

    s=None
    #s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    #with s:
    while True:
        inp = input('-> ');
        print(f'`{inp}`')
        msg='\n\n'
        for res in socket.getaddrinfo(ip, port, socket.AF_UNSPEC, socket.SOCK_STREAM):
            af, socktype, proto, canonname, sa = res
            #print('1',af)
            #print('2',socktype)
            #print('3',proto)
            #print('4',canonname)
            #print('5',sa)

            s=socket.socket(af,socktype)
            s.connect(sa)
            msg = msg+json.dumps({'query':inp,'expectResponse':True})
            s.send(msg.encode('utf-8'))
            data = s.recv(1024)
            dd = data.decode('utf-8')
            p = dd[:dd.rfind('\n')].rfind('\n')
            sjs=dd[p+1:]
            #print(f'`{sjs}`')
            jres = json.loads(sjs)
            rsp = ('response' in jres) and jres['response'] or None
            s = jres['success']
            print((s==True and 'Success!' or 'Error '))
            if type(rsp)==list:
                for i in rsp:
                    print(i)
            else:
                #pass
                print(rsp)
        print('\n')

    c = '''s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    with s:
        s = s.connect((ip, port))
        while True:
            inp = input('-> ');
            print(f'`{inp}`')
            msg='\n\n'+inp
            s.sendall(msg)'''
else:
    inp = sys.argv[1]
    if inp=='help':
        print('''
Execute o programa normalmente e insira os comandos que devem ser executados na base de dados SQLite.
Insira comandos SQLite pela linha de comando para executar na base de dados.
Exemplo:
    cmdExec.py "SELECT * FROM itens;" true > log.txt

O segundo parâmetro é o comando SQL para executar
O terceiro parâmetro é se é esperado um retorno, padrão é false
O "> log.txt" irá copiar toda a saída do programa para o arquivo log.txt caso a tela feche logo


help - Exibe ajuda
''')
    else:
        r = sys.argv[2].lowercase() == 'true' and True or False
        for res in socket.getaddrinfo(ip, port, socket.AF_UNSPEC, socket.SOCK_STREAM):
            af, socktype, proto, canonname, sa = res
            print('1',af)
            print('2',socktype)
            print('3',proto)
            print('4',canonname)
            print('5',sa)

            s=socket.socket(af,socktype)
            s.connect(sa)
            s.send(msg.encode('utf-8'))
    
