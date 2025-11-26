import { View, Text, TextInput, Button, Alert, Switch, FlatList, TouchableOpacity} from "react-native";
import { styles } from "../styles/styles";
//import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import { apagarUser, contarStats, itens, refresh, stats, token, tornarAdmin } from "../database/operacoes";
import { useState } from "react";

export default function PromoverScreen({mudarTela, usuarioId}) {
    refresh();
    const [tokenInput,setTokenInput] = useState('');

    return (
        <View style={styles.container}>

            <Text style={styles.promptText}>Insira o Token para se tornar Administrador</Text>
            <View style={styles.card}>
                <TextInput
                style={styles.input}
                placeholder="Token"
                value={tokenInput}
                onChangeText={setTokenInput}
                autoCapitalize="none"
                />
            </View>

            <View style={styles.card}>
                    <TouchableOpacity  style={(tokenInput=='')&&styles.no||styles.yes}  onPress={() => {{
                        if (tokenInput != '') {
                            tornarAdmin(usuarioId, tokenInput, mudarTela);
                        } else {
                            mudarTela("homeUsuario");
                        }
                        }}}>
                    <Text style={styles.askText}>{(tokenInput=='')&&"Voltar"||"Se Tornar Administrador"}</Text>
                    </TouchableOpacity>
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

