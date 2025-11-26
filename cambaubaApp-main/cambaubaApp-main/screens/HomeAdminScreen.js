import {View, Text, Button, ScrollView, Alert, FlatList, TouchableOpacity, Platform} from "react-native";
import { styles } from "../styles/styles";
import { contarStats, stats, itens, getItems, token, refresh } from "../database/operacoes";
import { useState } from "react";
import PedidoScreen from "./pedidoScreen";
import ConfirmarScreen from "./ConfirmarScreen";

const alert = (Platform.OS === 'web') && ((t,d) => {window.alert([t,d].filter(Boolean).join('\n'))}) || Alert.alert;

/*
    <Text style={styles.cardTitle}>Ações Rápidas</Text>
    <Button title="Ver Logs do Sistema" onPress={() => alert("Logs", "Aqui estariam os logs do sistema")} />
*/

const HomeAdminScreen = ({usuarioLogado, mudarTela, setUsuarioLogado, usuarios, setUsuarios, usuarioId}) => {
    refresh();
    const [pedPage, setPedPage] = useState('');
    const [userExclusao, setUserExclusao] = useState('');
    const [mostrarToken, setMostrarToken] = useState('');

    const sair = () => {
        setUsuarioLogado("");
        mudarTela("login");
    };

   const verEstoque = () => {
       mudarTela("estoque");
    };

    const verLogs = () => {
        mudarTela("logs");
    }

    const verToken = () => {
        if (mostrarToken == '') {
            let t = atob(token);
            setMostrarToken(t);
        } else {
            setMostrarToken('');
        }
        
    }

    const telaPedidos = () => {
       mudarTela("homeUsuario");
    };

    const telaRegistroProds = () => {
       mudarTela("productRegister");
    };

    const excluirUsuario = (usuarioParaExcluir, idUsuarioParaExcluir) => {
        //console.log('Excluirá ',usuarioParaExcluir);
        if (usuarioParaExcluir === usuarioLogado) {
            //console.log("Você não pode excluir sua própria conta!");
            alert("Erro", "Você não pode excluir sua própria conta!");
            return;
        }

        setUserExclusao([idUsuarioParaExcluir, usuarioParaExcluir]);
        /*Alert.alert(
            "Confirmar Exclusão",
            `Deseja excluir o usuário ${usuarioParaExcluir}?`,
            [
                { text: "Cancelar", style: "cancel" },
                { 
                    text: "Excluir", 
                    style: "destructive",
                    onPress: () => {
                        const novosUsuarios = usuarios.filter(u => u.usuario !== usuarioParaExcluir);
                        setUsuarios(novosUsuarios);
                        Alert.alert("Sucesso", "Usuário excluído com sucesso!");
                    }
                }
            ]
        );*/

    };

    const renderUsuario = ({ item }) => (
        <View style={styles.usv}><View><Text><Text style={{fontWeight:'bold',}}>{item[1]+1}•</Text> {item[0]}</Text></View><TouchableOpacity onPress={() => {excluirUsuario(item[0], item[1])}}><Text style={styles.exclBtn} >Excluir</Text></TouchableOpacity></View>
    );
    /*<View style={styles.usuarioItem}>
            <View>
                <Text style={styles.usuarioNome}>{item.usuario}</Text>
                <Text style={styles.usuarioTipo}>Tipo: {item.tipo}</Text>
            </View>
            {item.usuario !== usuarioLogado && (
                <Button 
                    title="Excluir" 
                    color="red" 
                    onPress={() => excluirUsuario(item.usuario)}
                />
            )}
        </View> */
    //console.log('estatisticas: ', stats);
    getItems();
    //console.log('itens: \n',itens);
    contarStats();
    return(
        (userExclusao=='') &&
            (
            <ScrollView contentContainerStyle={styles.container}>
                <Text style={styles.titulo}>Bem-vindo, Admin {usuarioLogado}!</Text>
                <Text style={styles.title}>Painel de Administração</Text>
                
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Gestão de Usuários</Text>
                    <Text style={styles.cardText}>Total de usuários: {stats['u']}</Text>
                    <Text style={styles.cardText}>
                        Administradores: {stats['a']}
                    </Text>
                    <Text style={styles.cardText}>Pedidos não respondidos: {stats['n']}</Text>
                </View>

                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Lista de Usuários</Text>
                    <View style={styles.histv}>
                    <FlatList
                        data={stats['us']}
                        renderItem={renderUsuario}
                        keyExtractor={(item) => item[1]}
                        scrollEnabled={false}
                    />
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.espaco} />
                    <View style={styles.card}>
                        {pedPage === '' && (
                            <Button title="Visualizar Pedidos" onPress={() => {setPedPage(1);}}/>
                        )} 
                        { (parseInt(pedPage) && !Number.isNaN(parseInt(pedPage))) && (
                        <View style={styles.card}>
                            <PedidoScreen 
                                pedPage={pedPage}
                                setPedPage={setPedPage}
                                usuarioId={usuarioId}    
                            />
                        </View>
                        ) || (null)}
                    </View>
                </View>
                
                <View style={styles.card}>
                <View style={styles.actBtn}>
                    <Button style={styles.actBtn} title="Ver Estoque" onPress={verEstoque}/>
                </View>
                <View style={styles.actBtn}>
                    <Button style={styles.actBtn} title="Tela de Pedidos" onPress={telaPedidos}/>
                </View>
                <View style={styles.actBtn}>
                    <Button style={styles.actBtn} title="Ver Logs do Sistema" onPress={verLogs}/>
                </View>
                <View style={styles.actBtn}>
                    <Button style={styles.actBtn} title={mostrarToken=='' && "Mostrar Token Administrador" || (`ESCONDER TOKEN`)} onPress={verToken}/>
                    <View style={styles.card}>
                    <Text style={styles.askText}>{mostrarToken=='' && "???" || (`${mostrarToken}`)}</Text>
                    </View>
                </View>
                <View style={styles.actBtn}>
                    <Button style={styles.actBtn} title="Registrar Novo Produto" onPress={telaRegistroProds}/>
                </View>
                </View>
                <View style={styles.actBtn}>

                    <Button style={styles.actBtn} title="Sair" onPress={sair}/>
                </View>
            </ScrollView>
    ) || (
        <ConfirmarScreen
            userExclusao={userExclusao}
            setUserExclusao={setUserExclusao}
            usuarioId={usuarioId}
        />
    )
    );
};

//                <Button title="Visualizar Pedidos" onPress={() => Alert.alert("Estatísticas", "Estatísticas do sistema")} />


export default HomeAdminScreen;
