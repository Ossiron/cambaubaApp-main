import { useState, useEffect } from "react";
import {View, Text, TextInput, Button, Alert, Platform} from "react-native";
import { styles} from "../styles/styles";
import { logar } from "../database/operacoes";
import { getItems, itens } from "../database/operacoes";

const alert = (Platform.OS === 'web') && ((t,d) => {window.alert([t,d].filter(Boolean).join('\n'))}) || Alert.alert;

const LoginScreen = ({ mudarTela, usuarios, setUsuarioLogado, setTipoUsuario, setUsuarioId }) => {
    const [usuario, setUsuario] = useState("");
    const [senha, setSenha] = useState("");
    const [logado, setLogado] = useState(false);

    const fazerLogin = () => {

        //console.log(usuario, senha)
        /*if (usuarios.length === 0) {
            Alert.alert("Erro", "Nenhum usuário cadastrado. Cadastre-se primeiro");
            //console.log('a');
            return;
        }*/

        if (usuario.trim() === "" || senha.trim() === "") {
            alert("Erro", "Preencha todos os campos");
            //console.log('b');
            return;
        }
        //console.log('yeah')
        logar(usuario, senha, setUsuarioLogado, setTipoUsuario, setLogado, mudarTela, setUsuarioId);

        //console.log(itens);
        //getItems();
        /*const usuarioEncontrado = usuarios.find(
            u => u.usuario === usuario && u.senha === senha
        );

        if (usuarioEncontrado) {
            setLogado(true);
            setUsuarioLogado(usuario);
            setTipoUsuario(usuarioEncontrado.tipo);
        } else {
            Alert.alert("Erro", "Usuário ou senha incorretos");
        }*/
    };
    
    useEffect(() => {
        if (logado) {
            // Verifica qual home redirecionar baseado no tipo de usuário
            const usuarioAtual = usuarios.find(u => u.usuario === usuario);
            if (usuarioAtual && usuarioAtual.tipo === "admin") {
                mudarTela("homeAdmin");
            } else {
                mudarTela("homeUsuario");
            }
        }
    }, [logado]);
    
    return(
        <>
            <Text style={styles.titulo}>Login</Text>
            <TextInput
                style={styles.input}
                placeholder="Usuário"
                value={usuario}
                onChangeText={setUsuario}
                autoCapitalize="none"
            />
            <TextInput
                style={styles.input}
                placeholder="Senha"
                secureTextEntry
                value={senha}
                onChangeText={setSenha}
            />
            <Button title="Entrar" onPress={fazerLogin}/>
            <View style={styles.espaco} />
            <Button title="Cadastrar-se" onPress={() => mudarTela("cadastro")}/>
        </>
    );
};

export default LoginScreen;