import { View, Text, TextInput, Button, Alert, Switch, FlatList} from "react-native";
import { styles } from "../styles/styles";
//import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import { contarStats, itens, stats } from "../database/operacoes";

const Litem = ({it}) => {
    //console.log('it: ',it);
    return (
    <View style={styles.card}>
        <Text style={styles.titulo}>{it[3]} {(parseInt(it[0]-it[1]) == 1) && "unidade" || "unidades"} ({it[1]} EMPRESTADOS)</Text>
    </View>
    )
}



/*
     <SafeAreaProvider style={styles.sav}>
            <SafeAreaView >
             </SafeAreaView>
        </SafeAreaProvider>
*/

export default function EstoqueScreen({mudarTela}) {
    const acessarMenu = () => {
        mudarTela("homeAdmin");
        ////console.log(lista);
        //updateList()
        //console.log('A lista atualizou??',itens);
    }

            //console.log('Os itens: \n',itens);

    let avLista = {}
    contarStats();
    //console.log('LIFE IS KILLING ME ', stats['bs'])
    //const carregarLista = () => {
    if (stats['bs']!=null) {
        stats['bs'].reduce((_, vals) => {
            let i_id = vals[1]; //copia da tabela emprestimos
            let a=vals[4];
            let d=vals[5];
            let is = itens[i_id]; //copia da tabela itens
            //console.log('item at ',i_id,' is ',is);
            //console.log(a,d,':ad')
            //console.log((a==1&&d==0)?"hey devolve!!!":"...");
            let adc = (a==1&&d==0)
            if (avLista[i_id]==null) {avLista[i_id]={};}
            avLista[i_id][0]=is[2]; //indice 0 e a qtd dos itens
            if (avLista[i_id][1] == null) {
                //console.log('a op: ', ((adc==true)&&vals[3]||0));
                avLista[i_id][1]=0;
                avLista[i_id][1]=avLista[i_id][1]+ ((adc==true)&&vals[3]||0);
            } else {
                //console.log('b op:', ((adc==true)&&vals[3]||0));
                avLista[i_id][1]=avLista[i_id][1]+ ((adc==true)&&vals[3]||0);
            }
            ////console.log('vals[3]=',vals[3])
            ////console.log('adc==',adc)
            ////console.log('final val: ', (adc==true) && ( (avLista[i_id][1]==null) && vals[3] || avLista[i_id][1]+vals[3]) || ( Number.isNaN( (parseInt(avLista[i_id][1]) ) )==true && 0 || avLista[i_id][1]) )
            ////console.log('final val: ',avLista[i_id][1])
            //avLista[i_id][1]= (adc==true)?( (avLista[i_id][1]==null) && vals[3] || avLista[i_id][1]+vals[3]) : ((Number.isNaN(avLista[i_id][1])||avLista[i_id][1]==null)&&0||avLista[i_id][1]); //indice 1 e a qtd emprestada
            avLista[i_id][2]=i_id; //indice 2 e o id mesmo
            avLista[i_id][3]=is[1]; //indice 3 e o nome mesmo
        },0)
    }
    
    let bLista = {};
    itens.reduce((_, vals) => {
        let id = vals[0];
        //console.log(avLista[id,' check id']);
        if (avLista[id] == null) {
            avLista[id]={};
            avLista[id][0]=vals[2];
            avLista[id][1]=0;
            avLista[id][2]=vals[0];
            avLista[id][3]=vals[1];
        }
    },0)
    //}
        //console.log('LIFE IS KILLING MEEE ',avLista);

//console.log('obks: ',Object.keys(avLista))

    return (
        <View style={styles.card}>
                
            {
                Object.keys(avLista).map((i,ind)=> {
                    //console.log(avLista[i]);
                    return (
                    <View key={ind} style={styles.card}>
                    <Text style={styles.si}>{avLista[i][0]-avLista[i][1]} unidades de {avLista[i][3]} {avLista[i][1]!=0&&<Text style={styles.siu}>(-{avLista[i][1]} EMPRESTADOS)</Text>}</Text>
                    </View>
                )})
            }

            <View>
                <Button style={styles.btn}  title="Voltar" onPress={acessarMenu}/>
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

