import { useState } from "react";
import { View, Text, TextInput, Button, Alert, Switch, Platform} from "react-native";
import { styles} from "../styles/styles";
import { cadastrarUser, refresh } from "../database/operacoes";

const alert = (Platform.OS === 'web') && ((t,d) => {window.alert([t,d].filter(Boolean).join('\n'))}) || Alert.alert;

const CadastroScreen = ({mudarTela, adicionarUsuario}) => {
    refresh();
    const [novoUsuario, setNovoUsuario] = useState("");
    const [novaSenha, setNovaSenha] = useState("");
    const [confirmarSenha, setConfirmarSenha] = useState("");
    const [isAdmin, setIsAdmin] = useState(false);

    const fazerCadastro = () => {
        if (novoUsuario.trim() === "" || novaSenha.trim() === "") {
            //console.log('a')
            alert("Erro", "Preencha todos os campos");
            return;
        }
        
        if (novaSenha !== confirmarSenha) {
            //console.log('b')
            alert("Erro", "As senhas não coincidem");
            return;
        }

        if (novaSenha.length < 6) {
            //console.log('c')
            alert("Erro", "A senha deve ter pelo menos 6 caracteres");
            return;
        }

        cadastrarUser(mudarTela, novoUsuario, novaSenha);
        //adicionarUsuario(novoUsuario, novaSenha, isAdmin);
        //Alert.alert("Sucesso", `Cadastro realizado! ${isAdmin ? "Administrador" : "Usuário"} criado com sucesso.`);
        //mudarTela("login");
    };
    
    return(
        <>
            <Text style={styles.titulo}>Cadastro</Text>
            <TextInput
                style={styles.input}
                placeholder="Novo Usuário"
                value={novoUsuario}
                onChangeText={setNovoUsuario}
                autoCapitalize="none"
            />
            <TextInput
                style={styles.input}
                placeholder="Nova Senha"
                secureTextEntry
                value={novaSenha}
                onChangeText={setNovaSenha}
            />
            <TextInput
                style={styles.input}
                placeholder="Confirmar Senha"
                secureTextEntry
                value={confirmarSenha}
                onChangeText={setConfirmarSenha}
            />
            
            
            
            <Button title="Cadastrar" onPress={fazerCadastro} />
            <View style={styles.espaco} />
            <Button title="Voltar ao Login" onPress={() => mudarTela("login")} />
        </>
    );
};

/*

<View style={{flexDirection: 'row', alignItems: 'center', marginVertical: 10}}>
                <Text>Cadastrar como Administrador</Text>
                <Switch
                    value={isAdmin}
                    onValueChange={setIsAdmin}
                    style={{marginLeft: 10}}
                />
            </View>

*/

export default CadastroScreen;