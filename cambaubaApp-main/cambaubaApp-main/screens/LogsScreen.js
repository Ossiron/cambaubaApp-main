import { View, Text, TextInput, Button, Alert, Switch, FlatList, TouchableOpacity} from "react-native";
import { styles } from "../styles/styles";
//import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import { apagarUser, contarStats, itens, stats, token, tornarAdmin } from "../database/operacoes";
import { useState } from "react";
import { ScrollView } from "react-native-web";

export default function LogsScreen({mudarTela, usuarioId}) {
    const voltar = () => {
        mudarTela("homeAdmin");
    }

    let logs = stats['ls'];
    console.log('logs: ',logs);

    const LItem = ({l}) => {
        //console.log('log: ',l)
        let log = l['item'];
        console.log('log: ',log)
        let d = new Date(log[5]*1e3)
        let timestamp = `${d.getDate()}/${d.getMonth()}/${d.getFullYear()} ${d.getHours()}:${d.getMinutes()}`;
        let u_n='Não Encontrado';
        let u_i=log[2];

        for (let i=0;i<stats['us'].length;i++) {
            if (stats['us'][i][1]==log[2]) {
                u_n=stats['us'][i][0];
                u_i=stats['us'][i][1];
                break;
            }
        }
        switch (log[1]) {
            case 0: {
                
                return(
                    <View style={styles.card}>
                    <Text  style={styles.logt}>Usuário {u_n} (índice {u_i+1}) <Text style={styles.promptHl}>se registrou</Text> - {timestamp}</Text>
                    </View>
                );
            }
            case 1: {
                let e_sel = null;
                for (let i=0;i<stats['bs'].length;i++) {
                    if (stats['bs'][i][6]==log[3]) {
                        e_sel=stats['bs'][i];
                        break;
                    }
                }

                return(
                    <View style={styles.card}>
                    <Text  style={styles.logt}>Usuário {u_n} (índice {u_i+1}) <Text style={styles.promptHl}>pediu</Text> {e_sel[3]}x {itens[e_sel[1]][1]} - {timestamp}</Text>
                    </View>
                );
            }
            case 2: {
                
                return(
                    <View style={styles.card}>
                    <Text  style={styles.logt}>Usuário {u_n} (índice {u_i+1}) <Text style={styles.promptHl}>foi promovido</Text> a Administrador - {timestamp}</Text>
                    </View>
                );
            }

            case 3: {
                let e_sel = null;
                for (let i=0;i<stats['bs'].length;i++) {
                    if (stats['bs'][i][6]==log[3]) {
                        e_sel=stats['bs'][i];
                        break;
                    }
                }

                let e_up = 'Usuário Não Encontrado';
                for (let i=0;i<stats['us'].length;i++) {
                    if (stats['us'][i][1]==e_sel[0]) {
                        e_up=stats['us'][i][0];
                        break;
                      }
                  }

                  let resposta = (e_sel[4]==0 && "Em Espera") || (e_sel[4]==-1 && "Negado") || (e_sel[4]==1 && ("Aprovado"));
                return(
                    <View style={styles.card}>
                    <Text  style={styles.logt}>Usuário {u_n} (índice {u_i+1}) <Text style={styles.promptHl}>alterou</Text> o pedido de {e_up} de {e_sel[3]}x {itens[e_sel[1]][1]} para {resposta} - {timestamp}</Text>
                    </View>
                );
            }
            case 4: {
                
                return(
                    <View style={styles.card}>
                    <Text  style={styles.logt}>Usuário {u_n} (índice {u_i+1}) <Text style={styles.promptHl}>removeu</Text> o usuário {log[4]} (índice {log[3]}) - {timestamp}</Text>
                    </View>
                );
            }
        }
    }

    return (
        <View style={styles.container}>
            <View style={styles.container}>
                <View style={styles.card}>
                    <FlatList
                        data={logs}
                        renderItem={(l) => <LItem l={l}/>}
                        keyExtractor={(log) => log[0]}
                    />
                </View>
                <View style={styles.card}>
                    <View style={styles.actBtn}>
                            <Button title="Voltar para o Painel Administrador" onPress={voltar}/>
                    </View>
                </View>
            </View>
        </View>
    );
}

/*
<FlatList
                    data={avLista}
                    renderItem={({item}) => <Litem it={item}/>}
                    keyExtractor={item => item[2]}
                />
*/

