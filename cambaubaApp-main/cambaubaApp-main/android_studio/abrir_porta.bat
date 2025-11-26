REM permite que o programa se comunique com o banco de dados
REM na porta localhost:3000/127.0.0.1:3000

adb reverse tcp:3000 tcp:3000
