import {View, Text, Button, ScrollView, TextInput, Alert, Platform} from "react-native";
import { styles } from "../styles/styles";
import { Picker } from '@react-native-picker/picker';
import { useState, useEffect } from "react";
import { getItems, itens, requestBorrow, emprestimos, getBorrows } from "../database/operacoes";
import EmprestimoScreen from "./emprestimoScreen";

const alert = (Platform.OS === 'web') && ((t,d) => {window.alert([t,d].filter(Boolean).join('\n'))}) || Alert.alert;

/*
<Picker
                    selectedValue={produto}
                    onValueChange={(itemValue) => setProduto(itemValue)}
                    style={styles.input}
                >
                    <Picker.Item label="Selecione um produto..." value="" color="#888" />
                    <Picker.Item label="Tablet" value="Tablet" />
                    <Picker.Item label="Notebook" value="Notebook" />
                    <Picker.Item label="Fonte de Notebook" value="Fonte de Notebook" />
                    <Picker.Item label="Celular" value="Celular" />
                    <Picker.Item label="Ipad" value="Ipad" />
                </Picker>

*/

/*
<TextInput
                    style={styles.input}
                    placeholder="Horário (HH:MM)"
                    value={horario}
                    onChangeText={(text) => setHorario(text)}
                />
*/

const HomeUsuarioScreen = ({usuarioLogado, mudarTela, setUsuarioLogado, usuarioId, tipoUsuario}) => {
    const [funcionario, setFuncionario] = useState('');
    const [produto, setProduto] = useState(0);
    const [quantidade, setQuantidade] = useState('');
    const [horario, setHorario] = useState('');

    const [empPage, setEmpPage] = useState(''); //página dos empréstimos

    //getBorrows(usuarioId); a funcao de logar ja faz isso


    // Preenche automaticamente o campo funcionário quando o componente é montado
    useEffect(() => {
        if (usuarioLogado) {
            setFuncionario(usuarioLogado);
        }
    }, [usuarioLogado]);

    const sair = () => {
        setUsuarioLogado("");
        mudarTela("login");
    };

    const promover = () => {
        mudarTela("promoverScreen");
    }

    const voltar = () => {
        if (tipoUsuario==true) {
            mudarTela("homeAdmin");
        }
    }

    const validarHorario = (valor) => {
        const regex = /^([01]\d|2[0-3]):([0-5]\d)$/;
        return regex.test(valor);
    };

    const abrirChamado = () => {
        console.log(produto);
        console.log(usuarioId);
        console.log(quantidade);
        console.log(funcionario);
        if (!funcionario.trim() || produto < 0) { // || !parseInt(quantidade)
            alert('Erro', 'Por favor, preencha todos os campos corretamente antes de abrir o chamado.');
            console.log('a');
            return;
        }

        if (isNaN(quantidade)) { // || Number(quantidade) <= 0
            alert('Erro', 'A quantidade deve ser um número maior que zero.');
            console.log('b');
            return;
        }

        /*if (!validarHorario(horario)) {
            alert('Erro', 'O horário deve estar no formato HH:MM (exemplo: 14:30).');
            return;
        }*/

        console.log(`Chamado aberto por ${funcionario}: ${quantidade}x ${produto} às ${horario}`);
        
        
        requestBorrow(mudarTela, produto, (quantidade==''||!parseInt(quantidade))&&1||quantidade, usuarioId);

        // Limpar os campos após abrir o chamado (exceto funcionário)
        //setProduto(0);
        setQuantidade('');
        //setHorario('');

        //console.log(itens);
        //getItems();
    };

    //console.log(itens);
    //getItems();

    getBorrows(usuarioId);


    //console.log('itens: ',itens);
    //console.log('emprestimozinhos: ', emprestimos);

    return(
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.titulo}>Bem-vindo, {usuarioLogado}!</Text>
            <Text style={styles.subtitulo}>Área do Usuário - Abrir Chamado</Text>
            
            <View style={styles.card}>
                <Text style={styles.cardTitle}>Abrir Novo Chamado</Text>
                
                <TextInput
                    style={[styles.input, { backgroundColor: '#f0f0f0' }]} // Cor de fundo cinza para indicar que é somente leitura
                    placeholder="Funcionário"
                    value={funcionario}
                    onChangeText={(text) => setFuncionario(text)}
                    editable={false} // Impede edição
                />
                
                <Picker
                    selectedValue={produto}
                    onValueChange={(itemVal) => setProduto(itemVal)}
                    style={styles.input}
                >   
                    {itens.map((op, ind) => (
                        <Picker.Item key={op[0]} label={`(${op[2]}) ${op[1]}`} value={op[0]}></Picker.Item>
                    ))}
                </Picker>


                <TextInput
                    style={styles.input}
                    placeholder="Quantidade (Padrão 1)"
                    keyboardType="numeric"
                    value={quantidade}
                    onChangeText={(text) => setQuantidade(text)}
                />

                

                <Button title="Abrir Chamado" onPress={abrirChamado} />
            </View>

            <View style={styles.card}>
                <Text style={styles.cardTitle}>Seus Chamados Recentes</Text>
                <View style={styles.card}>
                    {empPage === '' && (
                        <Button title="Ver Empréstimos" onPress={() => {setEmpPage(1);}}/>
                    )} 
                    { (parseInt(empPage) && !Number.isNaN(parseInt(empPage))) && (
                    <View style={styles.card}>
                        <EmprestimoScreen empPage={empPage} setEmpPage={setEmpPage} usuarioId={usuarioId}/>
                        

                    </View>
                    ) || (null)}
                </View>
                <Text style={styles.cardText}>• Nenhum chamado recente</Text>
                <Text style={styles.cardText}>• Visualizar histórico completo</Text>
            </View>
            
            { (tipoUsuario==true) && (
                <View style={styles.actBtn}>
                    <Button title="Voltar para o Painel Administrador" onPress={voltar}/>
                </View>
                )
                ||  <View style={styles.actBtn}>
                        <Button title="Inserir Token Administrador" onPress={promover}/>
                    </View>
            }


            {(tipoUsuario != true) && (
            <View style={styles.actBtn}>
                 <Button title="Sair" onPress={sair}/>
            </View> )
            || <Text></Text>
            }
        </ScrollView>
    );
};

/*
                <View>
                    {empPage === '' && (
                        <Button title="Ver Empréstimos"/>
                    )} { parseInt(empPage) && (
                    <emprestimoScreen/>
                    )}
                </View>
*/

/*
    <View style={styles.histv}>
                        <Text style={styles.histt}>1 Tablet - 25/25/25 <Text style={styles.ees}>Em Aguardo</Text></Text>
                        <Text style={styles.histt}>1 Tablet - 25/25/25 <Text style={styles.eap}>Aprovado</Text> <Text style={styles.ede}>Devolvido</Text></Text>
                        <Text style={styles.histt}>1 Tablet - 25/25/25 <Text style={styles.eap}>Aprovado</Text> <Text style={styles.end}>Não Devolvido</Text></Text>
                        <Text style={styles.histt}>1 Tablet - 25/25/25 <Text style={styles.ene}>Negado</Text></Text>
                </View>
*/

/*

{emprestimos.map((i,ind) => (
                        <Text>`${itens[i[1]]}`</Text>
                    ))}

*/

export default HomeUsuarioScreen;