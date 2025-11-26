//tela que o administrador avalia pedidos

import {View, Text, Button, ScrollView, TextInput, Alert, Platform, TouchableOpacity} from "react-native";
import { getItems, itens, requestBorrow, emprestimos, stats, contarStats, refresh } from "../database/operacoes";
import { styles } from "../styles/styles";
import { useState } from "react";
import { atualizarListaBorrows } from "../database/operacoes";

const alert = (Platform.OS === 'web') && ((t,d) => {window.alert([t,d].filter(Boolean).join('\n'))}) || Alert.alert;

const PedidoScreen = ({pedPage, setpedPage, usuarioId}) => {
    refresh();
    //const borrowStatus = stats['bs'].map((biten,ind) => ([aprovado,setAprovado] = useState(biten[4]), [devolvido, setDevolvido] = useState(biten[5])));
    const [borrowStatus, setBorrowStatus] = useState(stats['bs'].map((item, index) => ([item[4], item[5], item[0], item[1], item[6], false]))) //borrowStatus[indice do pedido] [0] aprovado [1] devolvido
                                                                                    //[aprovado, devolveu, u_id, i_id, id, mudou]
    const [currentBrwStatus, setCurrentBrwStatus] = useState(Array.from(borrowStatus));
    //console.log(borrowStatus);
    
    const proxPagina = () => {
        //console.log(pedPage);
        if (pedPage === '' || Number.isNaN(parseInt(pedPage))) {
            //console.log('a');
            setpedPage(1);
        } else {
            //console.log('b');
            setpedPage(pedPage+1);
        }
        //console.log(pedPage);
    }

    const antPagina = () => {
        if (pedPage === '' || Number.isNaN(parseInt(pedPage)) || (pedPage-1)<1) {
            //console.log('a');
            setpedPage(1);
        } else {
            //console.log('b');
            setpedPage(pedPage-1);
        }
        //console.log(pedPage);
    }
    //console.log('hey',stats['bs']);
    //console.log('hoy',borrowStatus);
    /*
        <View style={styles.setBtn}>
        <TouchableOpacity style={(item[4]==1) && styles.selOptBtn } ><Text style={styles.eap} >Aprovar</Text></TouchableOpacity>
        <TouchableOpacity style={(item[4]==-1) && styles.selOptBtn } ><Text style={styles.ene} >Negar</Text></TouchableOpacity>
        <TouchableOpacity style={(item[4]==0) && styles.selOptBtn } ><Text style={styles.ees} >Em Espera</Text></TouchableOpacity>
        <TouchableOpacity style={(item[4]==1 && item[5] == 1) && styles.selOptBtn } ><Text style={styles.ede}>Devolveu</Text></TouchableOpacity>
        <TouchableOpacity style={(item[4]==1 && item[5] == 0) && styles.selOptBtn } ><Text style={styles.end} >Não Devolveu</Text></TouchableOpacity>
        </View>
        </Text>
    */
    
    //stats['bs']=undefined;
    console.log('borrowStatus: ', borrowStatus)
    return (
        <View>
            <View style={styles.histv}>
                {
                    (stats['bs']!=null && stats['bs'].length>0) &&
                    (stats['bs'].map((item, index) => {
                        //bs: [0] u_id [1] i_id [2] data(unix) [3] qtd [4] aprovado [5] devolveu [6] id
                        let d = new Date(item[2]*1e3)
                        let timestamp = `${d.getDate()}/${d.getMonth()}/${d.getFullYear()} ${d.getHours()}:${d.getMinutes()}`;
                        
                        let u_id = item[0];
                        let user = null;
                        for (let i=0;i<stats['us'].length;i++) {
                            if (stats['us'][i][1]==u_id) {
                                user = stats['us'][i];
                                break;
                            }
                        }
                        console.log('id: ', item[0]);
                        console.log('procurado: ', stats['us'][item[0]]);
                        //let n = stats['us'][item[0]][0];
                        return(
                        <Text key={item[6]} style={styles.histt}>
                            {user[0]} Pediu {item[3]}x {itens[item[1]][1]} - {timestamp}

                            <View style={styles.setBtn}>
                        <TouchableOpacity style={   (borrowStatus[index][0]==1) && styles.selOptBtn } onPress={()=>
                        {
                            let b=Array.from(borrowStatus[index]);
                            b.splice(0,1,1);
                            b.splice(1,1,0);
                            let bl=Array.from(borrowStatus);
                            bl[index]=b;
                            bl[index][5]=(bl[index][0]!=currentBrwStatus[index][0])&&true||false;
                            setBorrowStatus(bl);
                            }  } ><Text style={styles.eap} >Aprovar</Text></TouchableOpacity>
                        <TouchableOpacity style={   (borrowStatus[index][0]==-1) && styles.selOptBtn } onPress={()=>{
                            let b=Array.from(borrowStatus[index]);
                            b.splice(0,1,-1);
                            b.splice(1,1,0);
                            let bl=Array.from(borrowStatus);
                            bl[index]=b;
                            bl[index][5]=(bl[index][0]!=currentBrwStatus[index][0])&&true||false;
                            setBorrowStatus(bl);
                            }  } ><Text style={styles.ene} >Negar</Text></TouchableOpacity>
                        <TouchableOpacity style={   (borrowStatus[index][0]==0) && styles.selOptBtn } onPress={()=>{
                            let b=Array.from(borrowStatus[index]);
                            b.splice(0,1,0);
                            b.splice(1,1,0);
                            let bl=Array.from(borrowStatus);
                            bl[index]=b;
                            bl[index][5]=(bl[index][0]!=currentBrwStatus[index][0])&&true||false;
                            setBorrowStatus(bl);
                            }  } ><Text style={styles.ees} >Em Espera</Text></TouchableOpacity>
                        <TouchableOpacity style={   (borrowStatus[index][0]==1 && borrowStatus[index][1]==1) && styles.selOptBtn } onPress={()=>{
                            let b=Array.from(borrowStatus[index]);
                            b.splice(1,1,b[0]==1&&1||0);
                            let bl=Array.from(borrowStatus);
                            bl[index]=b;
                            bl[index][5]=(bl[index][1]!=currentBrwStatus[index][1])&&true||false;
                            setBorrowStatus(bl);
                            }} ><Text style={styles.ede}>Devolveu</Text></TouchableOpacity>
                        <TouchableOpacity style={   (borrowStatus[index][0]==1 && borrowStatus[index][1]==0) && styles.selOptBtn } onPress={()=>{
                            let b=Array.from(borrowStatus[index]);
                            b.splice(1,1,0);
                            let bl=Array.from(borrowStatus);
                            bl[index]=b;
                            bl[index][5]=(bl[index][1]!=currentBrwStatus[index][1])&&true||false;
                            setBorrowStatus(bl);
                            }}  ><Text style={styles.end} >Não Devolveu</Text></TouchableOpacity>
                        </View>

                        </Text>)
                    }))
                    ||
                    <Text>Erro na rede, tente novamente.</Text>
                }
            </View>
            {stats['bs'].length>12 && (
            <View style={styles.multiBtns}>
                <Button title="<- Anterior" onPress={antPagina}/>
                <Button title={(JSON.stringify(borrowStatus)==JSON.stringify(currentBrwStatus)) && "Recarregar" || "Atualizar e Recarregar"}/>
                <Button title="Próximo ->" onPress={proxPagina}/>
            </View>) || (
            <View style={styles.oneBtn}>
                <Button title={(JSON.stringify(borrowStatus)==JSON.stringify(currentBrwStatus)) && "Recarregar" || "Atualizar e Recarregar"} onPress={()=>{
                    if ((JSON.stringify(borrowStatus)!=JSON.stringify(currentBrwStatus))) {
                    atualizarListaBorrows(borrowStatus, setCurrentBrwStatus, usuarioId)
                    } else {
                    contarStats();setBorrowStatus((stats['bs'].map((item, index) => ([item[4], item[5], item[0], item[1], item[6], false]))))
                    }}}/>
            </View>
            )}
        </View>
)};

/*
{
                    
                (stats['bs']!=null && stats['bs'].length>0)
                 && (() => {stats['bs'].map((item,index) => {
                    let d = new Date(item[2]*1e3)
                    let timestamp = `${d.getDate()}/${d.getMonth()}/${d.getFullYear()} ${d.getHours()}:${d.getMinutes()}`;
                    return (
                        <Text style={styles.histt}>{stats['us'][item[0]][1]} Pediu {item[3]}x {itens[item[1]][1]} - {timestamp}
                        <View style={styles.setBtn}>
                        <TouchableOpacity style={   (borrowStatus[index][0]==1) && styles.selOptBtn } onPress={()=>
                        {
                            let b=Array.from(borrowStatus[index]);
                            b.splice(0,1,1);
                            b.splice(1,1,0);
                            let bl=Array.from(borrowStatus);
                            bl[index]=b;
                            bl[index][5]=(bl[index][0]!=currentBrwStatus[index][0])&&true||false;
                            setBorrowStatus(bl);
                            }  } ><Text style={styles.eap} >Aprovar</Text></TouchableOpacity>
                        <TouchableOpacity style={   (borrowStatus[index][0]==-1) && styles.selOptBtn } onPress={()=>{
                            let b=Array.from(borrowStatus[index]);
                            b.splice(0,1,-1);
                            b.splice(1,1,0);
                            let bl=Array.from(borrowStatus);
                            bl[index]=b;
                            bl[index][5]=(bl[index][0]!=currentBrwStatus[index][0])&&true||false;
                            setBorrowStatus(bl);
                            }  } ><Text style={styles.ene} >Negar</Text></TouchableOpacity>
                        <TouchableOpacity style={   (borrowStatus[index][0]==0) && styles.selOptBtn } onPress={()=>{
                            let b=Array.from(borrowStatus[index]);
                            b.splice(0,1,0);
                            b.splice(1,1,0);
                            let bl=Array.from(borrowStatus);
                            bl[index]=b;
                            bl[index][5]=(bl[index][0]!=currentBrwStatus[index][0])&&true||false;
                            setBorrowStatus(bl);
                            }  } ><Text style={styles.ees} >Em Espera</Text></TouchableOpacity>
                        <TouchableOpacity style={   (borrowStatus[index][0]==1 && borrowStatus[index][1]==1) && styles.selOptBtn } onPress={()=>{
                            let b=Array.from(borrowStatus[index]);
                            b.splice(1,1,b[0]==1&&1||0);
                            let bl=Array.from(borrowStatus);
                            bl[index]=b;
                            bl[index][5]=(bl[index][1]!=currentBrwStatus[index][1])&&true||false;
                            setBorrowStatus(bl);
                            }} ><Text style={styles.ede}>Devolveu</Text></TouchableOpacity>
                        <TouchableOpacity style={   (borrowStatus[index][0]==1 && borrowStatus[index][1]==0) && styles.selOptBtn } onPress={()=>{
                            let b=Array.from(borrowStatus[index]);
                            b.splice(1,1,0);
                            let bl=Array.from(borrowStatus);
                            bl[index]=b;
                            bl[index][5]=(bl[index][1]!=currentBrwStatus[index][1])&&true||false;
                            setBorrowStatus(bl);
                            }}  ><Text style={styles.end} >Não Devolveu</Text></TouchableOpacity>
                        </View>
                        </Text>
                    )}) }) || (() => {
                        alert('Erro', 'Tente novamente');
                        contarStats();
                        })
*/

/*
    <Text style={styles.histt}>1 Tablet - 25/25/25 <Text style={styles.ees}>Em Aguardo</Text></Text>
    <Text style={styles.histt}>1 Tablet - 25/25/25 <Text style={styles.eap}>Aprovado</Text> <Text style={styles.ede}>Devolvido</Text></Text>
    <Text style={styles.histt}>1 Tablet - 25/25/25 <Text style={styles.eap}>Aprovado</Text> <Text style={styles.end}>Não Devolvido</Text></Text>
    <Text style={styles.histt}>1 Tablet - 25/25/25 <Text style={styles.ene}>Negado</Text></Text>
    <Text>`Tengo {pedPage} boloctas`</Text>
*/

export default PedidoScreen;
