//tela que o usuário comum vê os própios pedidos de empréstimo

import {View, Text, Button, ScrollView, TextInput, Alert} from "react-native";
import { getItems, itens, requestBorrow, emprestimos, getBorrows, refresh } from "../database/operacoes";
import { styles } from "../styles/styles";

const EmprestimoScreen = ({empPage, setEmpPage, usuarioId}) => {
    refresh();

    const proxPagina = () => {
        //console.log(empPage);
        if (empPage === '' || Number.isNaN(parseInt(empPage))) {
            //console.log('a');
            setEmpPage(1);
        } else {
            //console.log('b');
            setEmpPage(empPage+1);
        }
        //console.log(empPage);
    }

    const antPagina = () => {
        if (empPage === '' || Number.isNaN(parseInt(empPage)) || (empPage-1)<1) {
            //console.log('a');
            setEmpPage(1);
        } else {
            //console.log('b');
            setEmpPage(empPage-1);
        }
        //console.log(empPage);
    }

    console.log('emprestimos: ', emprestimos);

    return (
        <View>
            <View style={styles.histv}>
                {(emprestimos!=null&&emprestimos.length>0) && emprestimos.map((item,index) => {
                    let d = new Date(item[2]*1e3)
                    let timestamp = `${d.getDate()}/${d.getMonth()}/${d.getFullYear()} ${d.getHours()}:${d.getMinutes()}`;
                    return (
                        <Text key={item[6]} style={styles.histt}>{item[3]}x {itens[item[1]][1]} - {timestamp}  <Text style={ (item[4]==0) && styles.ees || (item[4]==1 && styles.eap || styles.ene) }> {(item[4]==0) && ("Em Aguardo") || (item[4]==1 && ("Aprovado") || ("Negado") )} </Text>{(item[4])!=1 && (<Text></Text>) || <Text style={(item[5]==1 && styles.ede || styles.end)}>{(item[5]==1 && "  Devolvido" || "  Não Devolvido")}</Text>}</Text>
                    )}) || <Text>Nenhum empréstimo</Text>}
            </View>
            {emprestimos!=null && emprestimos.length>12 && (
            <View style={styles.multiBtns}>
                <Button title="<- Anterior" onPress={antPagina}/>
                <Button title="Recarregar"/>
                <Button title="Próximo ->" onPress={proxPagina}/>
            </View>) || (
            <View style={styles.oneBtn}>
                <Button title="Recarregar" onPress={() => {getBorrows(usuarioId)}}/>
            </View>
            )}
        </View>
)};

/*
    <Text style={styles.histt}>1 Tablet - 25/25/25 <Text style={styles.ees}>Em Aguardo</Text></Text>
    <Text style={styles.histt}>1 Tablet - 25/25/25 <Text style={styles.eap}>Aprovado</Text> <Text style={styles.ede}>Devolvido</Text></Text>
    <Text style={styles.histt}>1 Tablet - 25/25/25 <Text style={styles.eap}>Aprovado</Text> <Text style={styles.end}>Não Devolvido</Text></Text>
    <Text style={styles.histt}>1 Tablet - 25/25/25 <Text style={styles.ene}>Negado</Text></Text>
    <Text>`Tengo {empPage} boloctas`</Text>
*/

export default EmprestimoScreen;