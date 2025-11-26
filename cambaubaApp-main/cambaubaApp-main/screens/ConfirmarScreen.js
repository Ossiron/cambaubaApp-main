import { View, Text, TextInput, Button, Alert, Switch, FlatList, TouchableOpacity} from "react-native";
import { styles } from "../styles/styles";
//import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import { apagarUser, contarStats, itens, stats, refresh } from "../database/operacoes";
import { useState } from "react";

export default function ConfirmarScreen({userExclusao, setUserExclusao, usuarioId}) {
    refresh();
    const [minT,setMinT] = useState(false);

    setTimeout(() => {
        setMinT(true);
    }, 2500);

    return (
        <View style={styles.card}>

            <Text style={styles.promptText}>Você deseja <Text style={styles.promptHl}>EXCLUIR</Text> o Usuário <Text style={styles.promptP}>{userExclusao[1]}</Text> ?</Text>    
            <View style={styles.twoBtns}>
                <TouchableOpacity  style={styles.no}  onPress={() => {setUserExclusao('')}}>
                <Text style={styles.askText}>Não</Text>
                </TouchableOpacity>

                <TouchableOpacity  style={(minT==false) && styles.yesWait || styles.yes}  onPress={() => { 
                    if (minT==true)  { 
                        apagarUser(userExclusao[0], usuarioId, userExclusao[1]); 
                        setUserExclusao(''); 
                    }
                    }}>
                <Text style={styles.askText}>{(minT==false) && "Sim (2)" || "Sim"}</Text>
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

