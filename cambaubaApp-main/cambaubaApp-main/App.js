import React, {useState} from "react";
import {View} from "react-native";
import LoginScreen from "./screens/LoginScreen";
import CadastroScreen from "./screens/CadastroScreen";
import HomeUsuarioScreen from "./screens/HomeUsuarioScreen";
import HomeAdminScreen from "./screens/HomeAdminScreen";
import EstoqueScreen from "./screens/EstoqueScreen";
import {styles} from "./styles/styles";
import { contarStats, getItems, getToken, itens, refresh } from "./database/operacoes";
import CarregandoScreen from "./screens/CarregandoScreen";
import PromoverScreen from "./screens/PromoverScreen";
import LogsScreen from "./screens/LogsScreen";
import ProductRegisterScreen from "./screens/ProductRegisterScreen";




const App = () => {
    refresh();
    const [telaAtual, setTelaAtual] = useState("login");
    const [usuarios, setUsuarios] = useState([]);
    const [usuarioLogado, setUsuarioLogado] = useState("");
    const [tipoUsuario, setTipoUsuario] = useState(""); // "usuario" ou "admin"
    const [usuarioId, setUsuarioId] = useState(-1);


    const adicionarUsuario = (novoUsuario, novaSenha, isAdmin = false) => {
        setUsuarios(prev => [...prev, { 
            usuario: novoUsuario, 
            senha: novaSenha,
            tipo: isAdmin ? "admin" : "usuario"
        }]);
    };

    getToken();
    getItems();
    console.log('itens: \n',itens);
    contarStats();

    return(
        <View style={styles.container}>
            {telaAtual === "login" && (
                <LoginScreen
                    mudarTela={setTelaAtual}
                    usuarios={usuarios}
                    setUsuarioLogado={setUsuarioLogado}
                    setTipoUsuario={setTipoUsuario}
                    setUsuarioId={setUsuarioId}
                />
            )}
            {telaAtual === "cadastro" && (
                <CadastroScreen
                    mudarTela={setTelaAtual}
                    adicionarUsuario={adicionarUsuario}
                />
            )}
            {telaAtual === 'homeUsuario' && (
                <HomeUsuarioScreen
                    usuarioLogado={usuarioLogado}
                    mudarTela={setTelaAtual}
                    setUsuarioLogado={setUsuarioLogado}
                    usuarioId={usuarioId}
                    tipoUsuario={tipoUsuario}
                />
            )}
            {telaAtual === 'homeAdmin' && (
                <HomeAdminScreen
                    usuarioLogado={usuarioLogado}
                    mudarTela={setTelaAtual}
                    setUsuarioLogado={setUsuarioLogado}
                    usuarios={usuarios}
                    setUsuarios={setUsuarios}
                    usuarioId={usuarioId}
                />
            )}
            {telaAtual === 'estoque' && (
                <EstoqueScreen
                    mudarTela={setTelaAtual}
                />
            )}
            {telaAtual === "carregando" && (
                <CarregandoScreen/>
            )}
            {telaAtual === "promoverScreen" && (
                <PromoverScreen
                    mudarTela={setTelaAtual}
                    usuarioId={usuarioId}
                />
            )}
            {telaAtual === "logs" && (
                <LogsScreen
                    mudarTela={setTelaAtual}
                />
            )}
            {telaAtual === "productRegister" && (
                <ProductRegisterScreen
                    mudarTela={setTelaAtual}
                    usuarioId={usuarioId}
                />
            )}
        </View>
    );
};

export default App;
